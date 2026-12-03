import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  CursorSchema,
  DashboardUserSchema,
  DashboardUserGetRequestSchema,
  DashboardUserGetResponseSchema,
  DashboardUserIDSchema,
  DashboardUserListRequestSchema,
  DashboardUserListResponseSchema,
  DashboardUserStatusSchema,
  EmailAddressSchema,
  RequestIDSchema,
  TimestampSchema,
} from '../../components/schemas'
import { DashboardUserModel } from './model'

export const dashboardUser = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    Cursor: CursorSchema,
    DashboardUser: DashboardUserSchema,
    DashboardUserGetRequest: DashboardUserGetRequestSchema,
    DashboardUserGetResponse: DashboardUserGetResponseSchema,
    DashboardUserID: DashboardUserIDSchema,
    DashboardUserListRequest: DashboardUserListRequestSchema,
    DashboardUserListResponse: DashboardUserListResponseSchema,
    DashboardUserStatus: DashboardUserStatusSchema,
    EmailAddress: EmailAddressSchema,
    RequestID: RequestIDSchema,
    Timestamp: TimestampSchema,
  })
  .post('/dashboard_user/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardUserGetRequest',
    response: { 200: 'DashboardUserGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve a Dashboard user',
      description:
        'The `/dashboard_user/get` endpoint provides details (such as email address) about a specific Dashboard user based on the `dashboard_user_id` field, which is returned in the `audit_trail` object of certain Monitor and Beacon endpoints. This can be used to identify the specific reviewer who performed a Dashboard action.',
      operationId: 'dashboardUserGet',
    },
  })
  .post('/dashboard_user/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardUserListRequest',
    response: { 200: 'DashboardUserListResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'List Dashboard users',
      description:
        'The `/dashboard_user/list` endpoint provides details (such as email address) about all Dashboard users associated with your account. This can be used to audit or track the list of reviewers for Monitor, Beacon, and Identity Verification products.',
      operationId: 'dashboardUserList',
    },
  })
