import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
