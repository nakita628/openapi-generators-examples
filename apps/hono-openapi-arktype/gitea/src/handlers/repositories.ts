import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
