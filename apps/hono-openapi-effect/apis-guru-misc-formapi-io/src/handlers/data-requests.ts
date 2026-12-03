import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AuthenticationErrorSchema,
  ErrorSchema,
  InvalidRequestSchema,
  SubmissionDataRequestSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(SubmissionDataRequestSchema)),
            },
          },
          description: 'completed submission data request found',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Invalid API token secret' } } },
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'submission data request not found',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Look up a submission data request',
      tags: ['PDF'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data_request: SubmissionDataRequestSchema,
                    errors: Schema.optionalKey(Schema.Array(Schema.String)),
                    status: Schema.Literals(['success', 'error']),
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
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(InvalidRequestSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Update a submission data request',
      tags: ['PDF'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_second_factor_type: Schema.optionalKey(
            Schema.Literals([
              'none',
              'phone_number',
              'totp',
              'mobile_push',
              'security_key',
              'fingerprint',
            ]),
          ),
          auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_type: Schema.optionalKey(
            Schema.Literals([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
          ),
          auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }).annotate({
          jsonSchemaExamples: [
            {
              auth_provider: 'google',
              auth_session_id_hash:
                '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
              auth_session_started_at: '2018-10-23 09:00:00 -0400',
              auth_type: 'oauth',
              metadata: { user_id: 123 },
            },
          ],
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(Schema.Array(Schema.String)),
                    status: Schema.Literals(['success', 'error']),
                    token: Schema.Struct({
                      data_request_url: Schema.String,
                      expires_at: Schema.String,
                      id: Schema.String,
                      secret: Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Creates a new data request token for form authentication',
      tags: ['PDF'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
