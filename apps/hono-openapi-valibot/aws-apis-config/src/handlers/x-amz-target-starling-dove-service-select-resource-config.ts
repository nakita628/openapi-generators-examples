import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidExpressionExceptionSchema,
  SelectResourceConfigResponseSchema,
  SelectResourceConfigRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceSelectResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.SelectResourceConfig',
  describeRoute({
    operationId: 'SelectResourceConfig',
    description:
      '<p>Accepts a structured query language (SQL) <code>SELECT</code> command, performs the corresponding search, and returns resource configurations matching the properties.</p> <p>For more information about query components, see the <a href="https://docs.aws.amazon.com/config/latest/developerguide/query-components.html"> <b>Query Components</b> </a> section in the <i>Config Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SelectResourceConfigResponseSchema) } },
      },
      '480': {
        description: 'InvalidExpressionException',
        content: { 'application/json': { schema: resolver(InvalidExpressionExceptionSchema) } },
      },
      '481': {
        description: 'InvalidLimitException',
        content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.SelectResourceConfig'),
    }),
  ),
  validator('json', SelectResourceConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
