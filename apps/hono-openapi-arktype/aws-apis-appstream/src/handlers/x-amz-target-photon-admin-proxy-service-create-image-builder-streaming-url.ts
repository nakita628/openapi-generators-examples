import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  CreateImageBuilderStreamingURLResultSchema,
  CreateImageBuilderStreamingURLRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingUrlHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL',
    describeRoute({
      operationId: 'CreateImageBuilderStreamingURL',
      description: 'Creates a URL to start an image builder streaming session.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateImageBuilderStreamingURLResultSchema) },
          },
        },
        '480': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
        'x-amz-target': "'PhotonAdminProxyService.CreateImageBuilderStreamingURL'",
      }),
    ),
    validator('json', CreateImageBuilderStreamingURLRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
