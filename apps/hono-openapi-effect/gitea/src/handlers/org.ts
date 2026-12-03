import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
  validator('json', Schema.toStandardSchemaV1(CreateRepoOptionSchema)),
  (c) => { throw new Error('Not implemented') },
)
