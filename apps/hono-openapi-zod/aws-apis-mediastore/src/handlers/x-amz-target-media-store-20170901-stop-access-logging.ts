import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  StopAccessLoggingOutputSchema,
  StopAccessLoggingInputSchema,
} from '../components'

export const xAmzTargetMediaStore20170901StopAccessLoggingHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.StopAccessLogging',
  describeRoute({
    operationId: 'StopAccessLogging',
    description:
      'Stops access logging on the specified container. When you stop access logging on a container, MediaStore stops sending access logs to Amazon CloudWatch Logs. These access logs are not saved and are not retrievable.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopAccessLoggingOutputSchema) } },
      },
      '480': {
        description: 'ContainerInUseException',
        content: { 'application/json': { schema: resolver(ContainerInUseExceptionSchema) } },
      },
      '481': {
        description: 'ContainerNotFoundException',
        content: { 'application/json': { schema: resolver(ContainerNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('MediaStore_20170901.StopAccessLogging'),
    }),
  ),
  validator('json', StopAccessLoggingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
