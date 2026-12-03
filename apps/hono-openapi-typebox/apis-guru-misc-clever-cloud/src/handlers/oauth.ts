import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RightsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    describeRoute({
      operationId: 'postOauthAccessToken',
      responses: { '200': { description: 'postAccessTokenRequest' } },
      tags: ['all', 'oauth'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          oauth_consumer_key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          oauth_signature_method: Type.Optional(Type.String()),
          oauth_signature: Type.Optional(Type.String()),
          oauth_timestamp: Type.Optional(Type.String()),
          oauth_nonce: Type.Optional(Type.String()),
          oauth_version: Type.Optional(Type.String()),
          oauth_verifier: Type.Optional(Type.String()),
          oauth_callback: Type.Optional(Type.String()),
          oauth_token_secret: Type.Optional(Type.String()),
          oauth_callback_confirmed: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/access_token_query',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'oauth'] }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          oauth_consumer_key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          oauth_signature_method: Type.Optional(Type.String()),
          oauth_signature: Type.Optional(Type.String()),
          oauth_timestamp: Type.Optional(Type.String()),
          oauth_nonce: Type.Optional(Type.String()),
          oauth_version: Type.Optional(Type.String()),
          oauth_verifier: Type.Optional(Type.String()),
          oauth_callback: Type.Optional(Type.String()),
          oauth_token_secret: Type.Optional(Type.String()),
          oauth_callback_confirmed: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize',
    describeRoute({
      operationId: 'getOauthAuthorize',
      responses: { '200': { description: 'authorizeForm' } },
      tags: ['all', 'oauth'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ oauth_token: Type.Optional(Type.String()) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ cookie: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize',
    describeRoute({
      operationId: 'postOauthAuthorize',
      responses: { '200': { description: 'authorizeToken' } },
      tags: ['all', 'oauth'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          almighty: Type.Optional(Type.String()),
          access_organisations: Type.Optional(Type.String()),
          manage_organisations: Type.Optional(Type.String()),
          manage_organisations_services: Type.Optional(Type.String()),
          manage_organisations_applications: Type.Optional(Type.String()),
          manage_organisations_members: Type.Optional(Type.String()),
          access_organisations_bills: Type.Optional(Type.String()),
          access_organisations_credit_count: Type.Optional(Type.String()),
          access_organisations_consumption_statistics: Type.Optional(Type.String()),
          access_personal_information: Type.Optional(Type.String()),
          manage_personal_information: Type.Optional(Type.String()),
          manage_ssh_keys: Type.Optional(Type.String()),
          manage_services: Type.Optional(Type.String()),
          manage_applications: Type.Optional(Type.String()),
          access_bills: Type.Optional(Type.String()),
          access_credit_count: Type.Optional(Type.String()),
          access_consumption_statistics: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ cookie: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token',
    describeRoute({
      operationId: 'postOauthRequestToken',
      responses: { '200': { description: 'postReqTokenRequest' } },
      tags: ['all', 'oauth'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          oauth_consumer_key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          oauth_signature_method: Type.Optional(Type.String()),
          oauth_signature: Type.Optional(Type.String()),
          oauth_timestamp: Type.Optional(Type.String()),
          oauth_nonce: Type.Optional(Type.String()),
          oauth_version: Type.Optional(Type.String()),
          oauth_verifier: Type.Optional(Type.String()),
          oauth_callback: Type.Optional(Type.String()),
          oauth_token_secret: Type.Optional(Type.String()),
          oauth_callback_confirmed: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token_query',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'oauth'] }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          oauth_consumer_key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          oauth_signature_method: Type.Optional(Type.String()),
          oauth_signature: Type.Optional(Type.String()),
          oauth_timestamp: Type.Optional(Type.String()),
          oauth_nonce: Type.Optional(Type.String()),
          oauth_version: Type.Optional(Type.String()),
          oauth_verifier: Type.Optional(Type.String()),
          oauth_callback: Type.Optional(Type.String()),
          oauth_token_secret: Type.Optional(Type.String()),
          oauth_callback_confirmed: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/rights',
    describeRoute({
      operationId: 'getOauthRights',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RightsSchema)) } },
          description: 'getAvailableRights',
        },
      },
      tags: ['all', 'oauth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
