import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  GetUploadStatusResponseSchema,
  GetUploadStatusRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus',
  describeRoute({
    deprecated: true,
    operationId: 'GetUploadStatus',
    description: 'Gets the status of the specified upload.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetUploadStatusResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': "'IotThingsGraphFrontEndService.GetUploadStatus'",
    }),
  ),
  validator('json', GetUploadStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
