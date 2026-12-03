import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DashboardUserGetRequestSchema,
  DashboardUserGetResponseSchema,
  DashboardUserListRequestSchema,
  DashboardUserListResponseSchema,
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

export const dashboardUserHandler = new Hono()
  .post(
    '/dashboard_user/get',
    describeRoute({
      description: 'Retrieve information about a dashboard user.',
      externalDocs: { url: '/api/products/monitor/#dashboard_userget' },
      operationId: 'dashboardUserGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    created_at: '2020-07-24T03:26:02Z',
                    email_address: 'user@example.com',
                    id: '54350110fedcbaf01234ffee',
                    request_id: 'saKrIBuEB9qJZng',
                    status: 'active',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DashboardUserGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a dashboard user',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(DashboardUserGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboard_user/list',
    describeRoute({
      description: 'List all dashboard users associated with your account.',
      externalDocs: { url: '/api/products/monitor/#dashboard_userlist' },
      operationId: 'dashboardUserList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    dashboard_users: [
                      {
                        created_at: '2020-07-24T03:26:02Z',
                        email_address: 'user@example.com',
                        id: '54350110fedcbaf01234ffee',
                        status: 'active',
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DashboardUserListResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List dashboard users',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(DashboardUserListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
