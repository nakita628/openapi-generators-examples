import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccountNameSchema,
  KindSchema,
  ResourceIDSchema,
  BadRequestResponse,
  InternalServerErrorResponse,
  ResourceNotFoundResponse,
  UnprocessableEntityResponse,
} from '../components'

export const publicKeysHandler = new Hono().get(
  '/public_keys/:account/:kind/:identifier',
  describeRoute({
    description:
      'Shows all public keys for a resource as newline delimited string for compatibility with the authorized_keys SSH format.\nReturns an empty string if the resource does not exist, to prevent attackers from determining whether a resource exists.\n',
    operationId: 'showPublicKeys',
    responses: {
      '200': {
        content: {
          'text/plain': {
            example:
              'ssh-rsa AAAAB3Nzabc2 admin@alice.com\n\nssh-rsa AAAAB3Nza3nx alice@example.com\n',
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
          },
        },
        description:
          'Public keys for a resource as newline delimited string for compatibility with the authorized_keys SSH format. Empty string if the resource does not exist',
      },
      '400': BadRequestResponse,
      '404': ResourceNotFoundResponse,
      '422': UnprocessableEntityResponse,
      '500': InternalServerErrorResponse,
    },
    summary: 'Shows all public keys for a resource.',
    tags: ['public keys'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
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
