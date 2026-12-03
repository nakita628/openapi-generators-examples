import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DistrictResponseSchema,
  StudentContactResponseSchema,
  StudentContactsResponseSchema,
  StudentResponseSchema,
  NotFoundResponse,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      description: 'Returns a list of student contacts',
      operationId: 'getContacts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StudentContactsResponseSchema)),
            },
          },
          description: 'OK Response',
        },
      },
      tags: ['Contacts'],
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
              .check(Schema.isInt()),
          ),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id',
    describeRoute({
      description: 'Returns a specific student contact',
      operationId: 'getContact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StudentContactResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Contacts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/district',
    describeRoute({
      description: 'Returns the district for a student contact',
      operationId: 'getDistrictForStudentContact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistrictResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Contacts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/student',
    describeRoute({
      description: 'Returns the student for a student contact',
      operationId: 'getStudentForContact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StudentResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Contacts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
