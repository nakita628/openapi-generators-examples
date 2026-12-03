import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProjectUsersSchema, _400ErrorResponse } from '../components'

export const projectsUsersHandler = new Hono().get(
  '/ProjectsUsers',
  describeRoute({
    security: [{ OAuth2: ['projects', 'projects.read'] }],
    tags: ['Project'],
    summary: 'Retrieves a list of all project users',
    operationId: 'getProjectUsers',
    description: 'Allows you to retrieve the users on a projects.',
    responses: {
      '200': {
        description: 'OK/success, returns a list of project users',
        content: {
          'application/json': {
            schema: resolver(ProjectUsersSchema),
            example: {
              pagination: { page: 1, pageSize: 50, pageCount: 1, itemCount: 2 },
              items: [
                {
                  userId: '740add2a-a703-4b8a-a670-1093919c2040',
                  name: 'Test User',
                  email: 'test@xero.com',
                },
                {
                  userId: '00000000-0000-0000-0000-000000000000',
                  name: 'API Team',
                  email: 'api@xero.com',
                },
              ],
            },
          },
        },
      },
      '400': _400ErrorResponse,
    },
  }),
  validator(
    'query',
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(50)
        .meta({ examples: [100] })
        .exactOptional(),
    }),
  ),
  validator('header', z.object({ 'xero-tenant-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
