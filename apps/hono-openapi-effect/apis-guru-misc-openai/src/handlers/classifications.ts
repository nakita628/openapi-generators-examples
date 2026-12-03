import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateClassificationRequestSchema,
  CreateClassificationResponseSchema,
} from '../components'

export const classificationsHandler = new Hono().post(
  '/classifications',
  describeRoute({
    deprecated: true,
    operationId: 'createClassification',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateClassificationResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary:
      'Classifies the specified `query` using provided examples.\n\nThe endpoint first [searches](/docs/api-reference/searches) over the labeled examples\nto select the ones most relevant for the particular query. Then, the relevant examples\nare combined with the query to construct a prompt to produce the final label via the\n[completions](/docs/api-reference/completions) endpoint.\n\nLabeled examples can be provided via an uploaded `file`, or explicitly listed in the\nrequest using the `examples` parameter for quick tests and small scale use cases.\n',
    tags: ['OpenAI'],
  }),
  validator('json', Schema.toStandardSchemaV1(CreateClassificationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
