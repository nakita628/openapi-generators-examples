import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateContactPropertyOptionsSchema,
  CreateContactPropertyResponseSuccessSchema,
  GetContactPropertyResponseSuccessSchema,
  ListContactPropertiesResponseSuccessSchema,
  UpdateContactPropertyOptionsSchema,
  UpdateContactPropertyResponseSuccessSchema,
  RemoveContactPropertyResponseSuccessSchema,
} from '../components'

export const contactPropertiesHandler = new Hono()
  .get(
    '/contact-properties',
    describeRoute({
      operationId: 'contact-properties/list',
      tags: ['Contact Properties'],
      summary: 'Retrieve a list of contact properties',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListContactPropertiesResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact-properties',
    describeRoute({
      operationId: 'contact-properties/create',
      tags: ['Contact Properties'],
      summary: 'Create a new contact property',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CreateContactPropertyResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateContactPropertyOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact-properties/:id',
    describeRoute({
      operationId: 'contact-properties/get',
      tags: ['Contact Properties'],
      summary: 'Retrieve a single contact property',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetContactPropertyResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contact-properties/:id',
    describeRoute({
      operationId: 'contact-properties/remove',
      tags: ['Contact Properties'],
      summary: 'Remove an existing contact property',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RemoveContactPropertyResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contact-properties/:id',
    describeRoute({
      operationId: 'contact-properties/update',
      tags: ['Contact Properties'],
      summary: 'Update an existing contact property',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateContactPropertyResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateContactPropertyOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
