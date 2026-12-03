import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IdResponseSchema,
  HepsubSchemaSchema,
  HepsubResponseSchema,
  HepsubListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const hepsubsHandler = new Hono()
  .get(
    '/hepsubs',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'List HEP subscriptions',
      operationId: 'hepsubsList',
      responses: {
        '200': {
          description: 'HEP subscriptions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HepsubListResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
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
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[profile]': Schema.optionalKey(Schema.String),
          'filter[hepid]': Schema.optionalKey(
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
          'filter[hep_alias]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hepsubs',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'Create HEP subscription (admin)',
      operationId: 'hepsubsCreate',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(HepsubSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hepsubs/:hepsubId',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'HEP subscription by ID',
      operationId: 'hepsubsGet',
      responses: {
        '200': {
          description: 'HEP subscription',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HepsubResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hepsubId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hepsubs/:hepsubId',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'Update HEP subscription (admin)',
      operationId: 'hepsubsUpdate',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hepsubId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HepsubSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hepsubs/:hepsubId',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'Delete HEP subscription (admin)',
      operationId: 'hepsubsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hepsubId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
