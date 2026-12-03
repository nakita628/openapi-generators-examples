import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GitignoreTemplateInfoResponse,
  GitignoreTemplateListResponse,
  ErrorResponse,
} from '../components'

export const gitignoreHandler = new Hono()
  .get(
    '/gitignore/templates',
    describeRoute({
      operationId: 'listGitignoresTemplates',
      responses: { '200': GitignoreTemplateListResponse },
      summary: 'Returns a list of all gitignore templates',
      tags: ['miscellaneous'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitignore/templates/:name',
    describeRoute({
      operationId: 'getGitignoreTemplateInfo',
      responses: { '200': GitignoreTemplateInfoResponse, default: ErrorResponse },
      summary: 'Returns information about a gitignore template',
      tags: ['miscellaneous'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
