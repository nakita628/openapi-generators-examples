import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticationErrorSchema,
  ErrorSchema,
  InvalidRequestSchema,
  SubmissionDataRequestSchema,
} from '../components'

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

export const dataRequestsHandler = new Hono()
  .get(
    '/data_requests/:data_request_id',
    describeRoute({
      operationId: 'getDataRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    auth_phone_number_hash:
                      'fdcc3985b0698d655137019b1e776171081369f0aad125b8c7f57af2b8225490',
                    auth_provider: null,
                    auth_second_factor_type: 'phone_number',
                    auth_session_id_hash: null,
                    auth_session_started_at: '2018-10-23T13:00:00Z',
                    auth_type: 'password',
                    auth_user_id_hash:
                      '8ae0e445664ca53407906db8638d8ba07a2383f656383a4427bed1ab645ca29a',
                    auth_username_hash:
                      'b7c141423f7030a6a771563ee0731192ea871146653a3d0cf8f8b78ca8f9699b',
                    completed_at: null,
                    data: { last_name: 'Smithers' },
                    email: 'jdoe@example.com',
                    fields: ['last_name'],
                    id: 'drq_000000000000000001',
                    ip_address: '1.1.1.1',
                    metadata: { user_id: 42 },
                    name: 'John Doe',
                    order: 1,
                    sort_order: 0,
                    state: 'pending',
                    submission_id: 'sub_000000000000000001',
                    user_agent:
                      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/81.0.4044.122 Safari/537.36',
                    viewed_at: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SubmissionDataRequestSchema)),
            },
          },
          description: 'completed submission data request found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { error: 'Data request not found.', status: 'error' } },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'submission data request not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Look up a submission data request',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ data_request_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_requests/:data_request_id',
    describeRoute({
      operationId: 'updateDataRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data_request: {
                      auth_phone_number_hash: null,
                      auth_provider: 'google',
                      auth_second_factor_type: 'none',
                      auth_session_id_hash:
                        '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
                      auth_session_started_at: '2018-10-23T13:00:00Z',
                      auth_type: 'oauth',
                      auth_user_id_hash: null,
                      auth_username_hash: null,
                      completed_at: null,
                      data: { last_name: 'Smithers' },
                      email: 'jdoe@example.com',
                      fields: ['last_name'],
                      id: 'drq_000000000000000001',
                      ip_address: '1.1.1.1',
                      metadata: { user_id: 123 },
                      name: 'John Doe',
                      order: 1,
                      sort_order: 0,
                      state: 'pending',
                      submission_id: 'sub_000000000000000001',
                      user_agent:
                        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/81.0.4044.122 Safari/537.36',
                      viewed_at: null,
                    },
                    status: 'success',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data_request: SubmissionDataRequestSchema,
                    errors: Type.Optional(Type.Array(Type.String())),
                    status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
                  }),
                ),
              ),
            },
          },
          description: 'submission data request updated',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { error: 'Data request not found.', status: 'error' } },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'submission data request not found',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: ['Data requests cannot be updated after they have been completed.'],
                    status: 'error',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(InvalidRequestSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Update a submission data request',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ data_request_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            auth_phone_number_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            auth_provider: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            auth_second_factor_type: Type.Optional(
              Type.Union([
                Type.Literal('none'),
                Type.Literal('phone_number'),
                Type.Literal('totp'),
                Type.Literal('mobile_push'),
                Type.Literal('security_key'),
                Type.Literal('fingerprint'),
              ]),
            ),
            auth_session_id_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            auth_session_started_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            auth_type: Type.Optional(
              Type.Union([
                Type.Literal('none'),
                Type.Literal('password'),
                Type.Literal('oauth'),
                Type.Literal('email_link'),
                Type.Literal('phone_number'),
                Type.Literal('ldap'),
                Type.Literal('saml'),
              ]),
            ),
            auth_user_id_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            auth_username_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            fields: Type.Optional(Type.Array(Type.String())),
            metadata: Type.Optional(Type.Object({})),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            order: Type.Optional(Type.Integer()),
          },
          {
            examples: [
              {
                auth_provider: 'google',
                auth_session_id_hash:
                  '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
                auth_session_started_at: '2018-10-23 09:00:00 -0400',
                auth_type: 'oauth',
                metadata: { user_id: 123 },
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_requests/:data_request_id/tokens',
    describeRoute({
      operationId: 'createDataRequestToken',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    status: 'success',
                    token: {
                      data_request_url:
                        'http://app.docspring.local/data_requests/drq_000000000000000001?token_id=000000000000000001&token_secret=ABCDEF01234567890',
                      expires_at: '2018-10-20T14:00:00Z',
                      id: '000000000000000001',
                      secret: 'ABCDEF01234567890',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(Type.Array(Type.String())),
                    status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
                    token: Type.Object({
                      data_request_url: Type.String(),
                      expires_at: Type.String(),
                      id: Type.String(),
                      secret: Type.String(),
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'token created',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Creates a new data request token for form authentication',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ data_request_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
