import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IdResponseSchema,
  HepScriptUpsertSchema,
  HepScriptListResponseSchema,
  HepScriptResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
    describeRoute({
      tags: ['Settings'],
      summary: 'List HEP scripts',
      operationId: 'scriptsList',
      responses: {
        '200': {
          description: 'List of HEP scripts',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HepScriptListResponseSchema)),
            },
          },
        },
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
          'filter[profile]': Schema.optionalKey(Schema.String),
          'filter[type]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts',
    describeRoute({
      tags: ['Settings'],
      summary: 'Create HEP script (admin)',
      operationId: 'scriptsCreate',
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
    validator('json', Schema.toStandardSchemaV1(HepScriptUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:scriptId',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get HEP script by ID',
      operationId: 'scriptsGet',
      responses: {
        '200': {
          description: 'HEP script',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HepScriptResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/:scriptId',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update HEP script (admin)',
      operationId: 'scriptsUpdate',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HepScriptUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/:scriptId',
    describeRoute({
      tags: ['Settings'],
      summary: 'Delete HEP script (admin)',
      operationId: 'scriptsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
