import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { RepositoryResponse, ErrorResponse } from '../components'

export const repositoriesHandler = new Hono().get(
  '/repositories/:id',
  describeRoute({
    operationId: 'repoGetByID',
    responses: { '200': RepositoryResponse, default: ErrorResponse },
    summary: 'Get a repository by id',
    tags: ['repository'],
  }),
  validator(
    'param',
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
