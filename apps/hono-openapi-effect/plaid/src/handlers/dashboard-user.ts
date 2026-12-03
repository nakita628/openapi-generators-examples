import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DashboardUserGetRequestSchema,
  DashboardUserGetResponseSchema,
  DashboardUserListRequestSchema,
  DashboardUserListResponseSchema,
} from '../components'

export const dashboardUserHandler = new Hono()
  .post(
    '/dashboard_user/get',
    describeRoute({
      summary: 'Retrieve a Dashboard user',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardUserGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: '54350110fedcbaf01234ffee',
                    created_at: '2020-07-24T03:26:02Z',
                    email_address: 'user@example.com',
                    status: 'active',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'dashboardUserGet',
      description:
        'The `/dashboard_user/get` endpoint provides details (such as email address) about a specific Dashboard user based on the `dashboard_user_id` field, which is returned in the `audit_trail` object of certain Monitor and Beacon endpoints. This can be used to identify the specific reviewer who performed a Dashboard action.',
      externalDocs: { url: '/api/kyc-aml-users/#dashboard_userget' },
    }),
    validator('json', Schema.toStandardSchemaV1(DashboardUserGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboard_user/list',
    describeRoute({
      summary: 'List Dashboard users',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardUserListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    dashboard_users: [
                      {
                        id: '54350110fedcbaf01234ffee',
                        created_at: '2020-07-24T03:26:02Z',
                        email_address: 'user@example.com',
                        status: 'active',
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'dashboardUserList',
      description:
        'The `/dashboard_user/list` endpoint provides details (such as email address) about all Dashboard users associated with your account. This can be used to audit or track the list of reviewers for Monitor, Beacon, and Identity Verification products.',
      externalDocs: { url: '/api/kyc-aml-users/#dashboard_userlist' },
    }),
    validator('json', Schema.toStandardSchemaV1(DashboardUserListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
