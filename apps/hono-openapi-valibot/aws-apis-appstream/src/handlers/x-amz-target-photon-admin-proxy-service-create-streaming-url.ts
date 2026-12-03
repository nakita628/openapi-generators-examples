import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  CreateStreamingURLResultSchema,
  CreateStreamingURLRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateStreamingUrlHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL',
  describeRoute({
    operationId: 'CreateStreamingURL',
    description:
      'Creates a temporary URL to start an AppStream 2.0 streaming session for the specified user. A streaming URL enables application streaming to be tested without user setup. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateStreamingURLResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotAvailableException',
        content: { 'application/json': { schema: resolver(ResourceNotAvailableExceptionSchema) } },
      },
      '482': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.CreateStreamingURL'),
    }),
  ),
  validator('json', CreateStreamingURLRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
