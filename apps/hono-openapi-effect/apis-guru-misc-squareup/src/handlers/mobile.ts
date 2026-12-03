import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateMobileAuthorizationCodeRequestSchema,
  CreateMobileAuthorizationCodeResponseSchema,
} from '../components'

export const mobileHandler = new Hono().post(
  '/mobile/authorization-code',
  describeRoute({
    description:
      'Generates code to authorize a mobile application to connect to a Square card reader\n\nAuthorization codes are one-time-use and expire __60 minutes__ after being issued.\n\n__Important:__ The `Authorization` header you provide to this endpoint must have the following format:\n\n```\nAuthorization: Bearer ACCESS_TOKEN\n```\n\nReplace `ACCESS_TOKEN` with a\n[valid production authorization credential](https://developer.squareup.com/docs/build-basics/access-tokens).',
    operationId: 'CreateMobileAuthorizationCode',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(CreateMobileAuthorizationCodeResponseSchema),
            ),
          },
        },
        description: 'Success',
      },
    },
    security: [{ oauth2: ['PAYMENTS_WRITE_IN_PERSON'] }],
    summary: 'CreateMobileAuthorizationCode',
    tags: ['MobileAuthorization'],
  }),
  validator('json', Schema.toStandardSchemaV1(CreateMobileAuthorizationCodeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
