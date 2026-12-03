import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.StopAccessLogging'",
    }),
  ),
  validator('json', StopAccessLoggingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
