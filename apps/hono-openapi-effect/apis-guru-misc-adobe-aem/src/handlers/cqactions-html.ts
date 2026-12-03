import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  describeRoute({
    operationId: 'postCqActions',
    responses: { default: { description: 'Default response' } },
    tags: ['cq'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ authorizableId: Schema.String, changelog: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
