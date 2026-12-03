import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IdResponseSchema,
  AliasStructSchema,
  AliasListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const ipaliasesHandler = new Hono()
  .get(
    '/ipaliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'List IP aliases',
      operationId: 'ipaliasesList',
      responses: {
        '200': {
          description: 'List of IP aliases',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AliasListResponseSchema)),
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
          'filter[alias]': Schema.optionalKey(Schema.String),
          'filter[ip]': Schema.optionalKey(Schema.String),
          'filter[capture_id]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipaliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Create IP alias (admin)',
      operationId: 'ipaliasesCreate',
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
    validator('json', Schema.toStandardSchemaV1(AliasStructSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ipaliases/:aliasId',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Update IP alias (admin)',
      operationId: 'ipaliasesUpdate',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ aliasId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AliasStructSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipaliases/:aliasId',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Delete IP alias (admin)',
      operationId: 'ipaliasesDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ aliasId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
