import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  UpdateHubResponseSchema,
  UpdateHubRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateHubHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateHub',
  describeRoute({
    operationId: 'UpdateHub',
    description:
      '<p>Update a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateHubResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.UpdateHub'",
    }),
  ),
  validator('json', UpdateHubRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
