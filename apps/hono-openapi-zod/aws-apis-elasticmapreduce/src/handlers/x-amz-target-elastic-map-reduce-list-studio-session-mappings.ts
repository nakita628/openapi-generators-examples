import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('query', z.object({ Marker: z.string().exactOptional() })),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.ListStudioSessionMappings'),
    }),
  ),
  validator('json', ListStudioSessionMappingsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
