import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EmailSettingSchema,
  EmailListSchema,
  ErrorSchema,
  IntercomVersionSchema,
} from '../components'

export const emailsHandler = new Hono()
  .get(
    '/emails',
    describeRoute({
      summary: 'List all email settings',
      tags: ['Emails'],
      operationId: 'listEmails',
      description:
        'Lists all sender email address settings for the workspace\n\nRequires the `read_emails` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailListSchema)),
              examples: {
                'Successful response': {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'email_setting',
                        id: '1',
                        email: 'support@company.com',
                        verified: true,
                        domain: 'company.com',
                        brand_id: '9',
                        forwarding_enabled: true,
                        forwarded_email_last_received_at: 1710498600,
                        created_at: 1692530400,
                        updated_at: 1710498600,
                      },
                      {
                        type: 'email_setting',
                        id: '2',
                        email: 'hello@company.com',
                        verified: true,
                        domain: 'company.com',
                        brand_id: '10',
                        forwarding_enabled: false,
                        forwarded_email_last_received_at: null,
                        created_at: 1683729000,
                        updated_at: 1701424500,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:id',
    describeRoute({
      summary: 'Retrieve an email setting',
      tags: ['Emails'],
      operationId: 'retrieveEmail',
      description:
        'Fetches a specific email setting by its unique identifier\n\nRequires the `read_emails` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailSettingSchema)),
              examples: {
                'Successful response': {
                  value: {
                    type: 'email_setting',
                    id: '10',
                    email: 'support@company.com',
                    verified: true,
                    domain: 'company.com',
                    brand_id: '15',
                    forwarding_enabled: true,
                    forwarded_email_last_received_at: 1710498600,
                    created_at: 1692530400,
                    updated_at: 1710498600,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Email setting not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                'Email setting not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'req_12345',
                    errors: [{ code: 'not_found', message: 'Email setting not found' }],
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
