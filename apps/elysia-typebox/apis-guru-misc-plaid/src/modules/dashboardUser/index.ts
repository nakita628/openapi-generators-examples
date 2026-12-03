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
      summary: 'Retrieve a dashboard user',
      description: 'Retrieve information about a dashboard user.',
      operationId: 'dashboardUserGet',
    },
  })
  .post('/dashboard_user/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardUserListRequest',
    response: { 200: 'DashboardUserListResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'List dashboard users',
      description: 'List all dashboard users associated with your account.',
      operationId: 'dashboardUserList',
    },
  })
