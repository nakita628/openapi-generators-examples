import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, PaginatedPullrequestsSchema } from '../components'

export const pullrequestsHandler = new Hono().get(
  '/pullrequests/:selected_user',
  describeRoute({
    description:
      'Returns all pull requests authored by the specified user.\n\nBy default only open pull requests are returned. This can be controlled\nusing the `state` query parameter. To retrieve pull requests that are\nin one of multiple states, repeat the `state` parameter for each\nindividual state.\n\nThis endpoint also supports filtering and sorting of the results. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PaginatedPullrequestsSchema) } },
        description: 'All pull requests authored by the specified user.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'If the specified user does not exist.',
      },
    },
    security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    summary: 'List pull requests for a user',
    tags: ['Pullrequests'],
  }),
  validator('param', z.object({ selected_user: z.string() })),
  validator(
    'query',
    z.object({ state: z.enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
