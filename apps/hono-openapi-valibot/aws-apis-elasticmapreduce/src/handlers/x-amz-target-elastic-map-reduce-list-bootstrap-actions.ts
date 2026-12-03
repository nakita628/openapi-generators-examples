import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListBootstrapActionsOutputSchema,
  ListBootstrapActionsInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceListBootstrapActionsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
  describeRoute({
    operationId: 'ListBootstrapActions',
    description: 'Provides information about the bootstrap actions associated with a cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListBootstrapActionsOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ Marker: v.string() }))),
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
      'x-amz-target': v.literal('ElasticMapReduce.ListBootstrapActions'),
    }),
  ),
  validator('json', ListBootstrapActionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
