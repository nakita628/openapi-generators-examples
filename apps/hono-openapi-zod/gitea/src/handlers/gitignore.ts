import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
