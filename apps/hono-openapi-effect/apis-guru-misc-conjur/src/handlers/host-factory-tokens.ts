import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BadRequestResponse,
  InadequatePrivilegesResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
  UnprocessableEntityResponse,
} from '../components'

export const hostFactoryTokensHandler = new Hono()
  .post(
    '/host_factory_tokens',
    describeRoute({
      description:
        'Creates one or more tokens which can be used to bootstrap host identity. Responds with a JSON document containing the tokens and their restrictions.\n\nIf the tokens are created with a CIDR restriction, Conjur will only accept them from the whitelisted IP ranges.\n\n##### Permissions required\n#\n`execute` privilege on the Host Factory."\n',
      operationId: 'createToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      cidr: Schema.Array(Schema.String),
                      expiration: Schema.String,
                      token: Schema.String,
                    }),
                  ).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                          expiration: '2017-08-04T22:27:20+00:00',
                          token: '281s2ag1g8s7gd2ezf6td3d619b52t9gaak3w8rj0p38124n384sq7x',
                        },
                        {
                          cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                          expiration: '2017-08-04T22:27:20+00:00',
                          token: '2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Zero or more tokens were created and delivered in the response body',
        },
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Creates one or more host identity tokens.',
      tags: ['host factory'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cidr: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description: 'Number of host tokens to create',
              jsonSchemaExamples: [['127.0.0.1/32']],
            }),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description: 'Number of host tokens to create',
                jsonSchemaExamples: [2],
              }),
          ),
          expiration: Schema.String.annotate({
            description: '`ISO 8601 datetime` denoting a requested expiration time.',
            jsonSchemaExamples: ['2017-08-04T22:27:20+00:00'],
          }),
          host_factory: Schema.String.annotate({
            description: 'Fully qualified host factory ID',
            jsonSchemaExamples: ['myorg:host_factory:hf-db'],
          }),
        }).annotate({
          jsonSchemaExamples: [
            { expiration: '2017-08-04T22:27:20+00:00', host_factory: 'myorg:hosty_factory:hf-db' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/host_factory_tokens/:token',
    describeRoute({
      description:
        'Revokes a token, immediately disabling it.\n\n##### Permissions required\n\n`update` privilege on the host factory."\n',
      operationId: 'revokeToken',
      responses: {
        '204': { description: 'Token was successfully revoked' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '404': ResourceNotFoundResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Revokes a token, immediately disabling it.',
      tags: ['host factory'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            jsonSchemaExamples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
