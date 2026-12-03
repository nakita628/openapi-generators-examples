import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StopImageBuilderResultSchema,
  StopImageBuilderRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceStopImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder',
  describeRoute({
    operationId: 'StopImageBuilder',
    description: 'Stops the specified image builder.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopImageBuilderResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': "'PhotonAdminProxyService.StopImageBuilder'",
    }),
  ),
  validator('json', StopImageBuilderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
