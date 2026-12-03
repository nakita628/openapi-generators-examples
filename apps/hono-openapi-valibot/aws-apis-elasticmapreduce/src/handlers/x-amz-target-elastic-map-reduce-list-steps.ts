import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListStepsOutputSchema,
  ListStepsInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceListStepsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListSteps',
  describeRoute({
    operationId: 'ListSteps',
    description:
      'Provides a list of steps for the cluster in reverse order unless you specify <code>stepIds</code> with the request or filter by <code>StepStates</code>. You can specify a maximum of 10 <code>stepIDs</code>. The CLI automatically paginates results to return a list greater than 50 steps. To return more than 50 steps using the CLI, specify a <code>Marker</code>, which is a pagination token that indicates the next set of steps to retrieve.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStepsOutputSchema) } },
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
      'x-amz-target': v.literal('ElasticMapReduce.ListSteps'),
    }),
  ),
  validator('json', ListStepsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
