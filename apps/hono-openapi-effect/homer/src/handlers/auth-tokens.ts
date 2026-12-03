import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IdResponseSchema,
  AuthTokenCreateSchema,
  AuthTokenUpdateSchema,
  AuthTokenCreateResponseSchema,
  AuthTokenResponseSchema,
  AuthTokenListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const authTokensHandler = new Hono()
  .get(
    '/auth-tokens',
    describeRoute({
      tags: ['Tokens'],
      summary: 'List auth tokens (admin)',
      operationId: 'authTokensList',
      responses: {
        '200': {
          description: 'Tokens',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthTokenListResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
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
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[active]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth-tokens',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Create auth token (admin)',
      operationId: 'authTokensCreate',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthTokenCreateResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AuthTokenCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth-tokens/:tokenId',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Get auth token (admin)',
      operationId: 'authTokensGet',
      responses: {
        '200': {
          description: 'Token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthTokenResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth-tokens/:tokenId',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Update auth token (admin)',
      operationId: 'authTokensUpdate',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AuthTokenUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth-tokens/:tokenId',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Delete auth token (admin)',
      operationId: 'authTokensDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
