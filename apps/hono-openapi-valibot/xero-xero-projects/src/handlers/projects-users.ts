import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', examples: [1] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.metadata({ examples: [1], default: 1 }),
      ),
      pageSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500, examples: [100] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          '50',
        ),
        v.metadata({ examples: [100], default: 50 }),
      ),
    }),
  ),
  validator('header', v.object({ 'xero-tenant-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
