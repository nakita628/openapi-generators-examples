import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  StopNotebookExecutionInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceStopNotebookExecutionHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.StopNotebookExecution',
  describeRoute({
    operationId: 'StopNotebookExecution',
    description: 'Stops a notebook execution.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('ElasticMapReduce.StopNotebookExecution'),
    }),
  ),
  validator('json', StopNotebookExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
