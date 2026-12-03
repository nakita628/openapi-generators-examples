import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CompositeTokenSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens',
    describeRoute({
      description: 'Retrieve a list of tokens.\n',
      operationId: 'GetTokenCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CompositeTokenSchema))),
            },
          },
          description: 'A list of tokens was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of tokens',
      tags: ['Payment Tokens'],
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
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens',
    describeRoute({
      description:
        '[FramePay](https://docs.rebilly.com/docs/developer-docs/framepay/)\nis the recommended way to\ncreate a payment token because it minimizes\nPCI DSS compliance.  Once a payment token\nis created, it can only be used once.\n\nA payment token expires upon first use\nor within 30 minutes of the token creation\n(whichever comes first).\n',
      operationId: 'PostToken',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompositeTokenSchema)),
            },
          },
          description: 'Token was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      security: [{ PublishableApiKey: [] }, { SecretApiKey: [] }, { JWT: [] }],
      summary: 'Create a payment token',
      tags: ['Payment Tokens'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CompositeTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token',
    describeRoute({
      description: 'Retrieve a token with specified identifier string.\n',
      operationId: 'GetToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompositeTokenSchema)),
            },
          },
          description: 'Token was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      security: [{ PublishableApiKey: [] }],
      summary: 'Retrieve a token',
      tags: ['Payment Tokens'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
