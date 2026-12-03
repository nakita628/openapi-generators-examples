import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CreateRepoOptionSchema, RepositoryResponse, ErrorResponse } from '../components'

export const orgHandler = new Hono().post(
  '/org/:org/repos',
  describeRoute({
    deprecated: true,
    operationId: 'createOrgRepoDeprecated',
    responses: { '201': RepositoryResponse, default: ErrorResponse },
    summary: 'Create a repository in an organization',
    tags: ['organization'],
  }),
  validator('param', type({ org: 'string' })),
  validator('json', CreateRepoOptionSchema),
  (c) => { throw new Error('Not implemented') },
)
