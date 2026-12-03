import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DeleteStudioInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceDeleteStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DeleteStudio',
  describeRoute({
    operationId: 'DeleteStudio',
    description: 'Removes an Amazon EMR Studio from the Studio metadata store.',
    responses: {
      '200': { description: 'Success' },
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
      'x-amz-target': v.literal('ElasticMapReduce.DeleteStudio'),
    }),
  ),
  validator('json', DeleteStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
