import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ListStudioSessionMappingsOutputSchema,
  ListStudioSessionMappingsInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceListStudioSessionMappingsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
  describeRoute({
    operationId: 'ListStudioSessionMappings',
    description:
      'Returns a list of all user or group session mappings for the Amazon EMR Studio specified by <code>StudioId</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListStudioSessionMappingsOutputSchema) },
        },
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
      'x-amz-target': v.literal('ElasticMapReduce.ListStudioSessionMappings'),
    }),
  ),
  validator('json', ListStudioSessionMappingsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
