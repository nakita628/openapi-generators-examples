import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  UserOrganizationCreateRequestBodySchema,
  UserOrganizationCreateResponseSchema,
  UserOrganizationsListResponseSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    describeRoute({
      summary: 'List organizations the user belongs to',
      tags: ['Organizations'],
      operationId: 'UserOrganizationsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(UserOrganizationsListResponseSchema) },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    describeRoute({
      summary: 'Create an organization',
      tags: ['Organizations'],
      operationId: 'UserOrganizationCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(UserOrganizationCreateResponseSchema) },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator('json', UserOrganizationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
