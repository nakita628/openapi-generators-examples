import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    }),
  ),
  validator('header', type({ 'xero-tenant-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
