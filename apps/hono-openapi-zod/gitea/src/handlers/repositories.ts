import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { RepositoryResponse, ErrorResponse } from '../components'

export const repositoriesHandler = new Hono().get(
  '/repositories/:id',
  describeRoute({
    operationId: 'repoGetByID',
    responses: { '200': RepositoryResponse, default: ErrorResponse },
    summary: 'Get a repository by id',
    tags: ['repository'],
  }),
  validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
  (c) => { throw new Error('Not implemented') },
)
