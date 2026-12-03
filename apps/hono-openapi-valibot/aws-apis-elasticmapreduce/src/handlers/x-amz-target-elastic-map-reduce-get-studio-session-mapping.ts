import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  GetStudioSessionMappingOutputSchema,
  GetStudioSessionMappingInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceGetStudioSessionMappingHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping',
  describeRoute({
    operationId: 'GetStudioSessionMapping',
    description:
      'Fetches mapping details for the specified Amazon EMR Studio and identity (user or group).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetStudioSessionMappingOutputSchema) } },
      },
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
      'x-amz-target': v.literal('ElasticMapReduce.GetStudioSessionMapping'),
    }),
  ),
  validator('json', GetStudioSessionMappingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
