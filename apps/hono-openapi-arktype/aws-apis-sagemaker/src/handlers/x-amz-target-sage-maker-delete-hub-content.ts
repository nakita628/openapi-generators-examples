import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ResourceInUseSchema,
  DeleteHubContentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteHubContentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteHubContent',
  describeRoute({
    operationId: 'DeleteHubContent',
    description:
      '<p>Delete the contents of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '481': {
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
      'x-amz-target': "'SageMaker.DeleteHubContent'",
    }),
  ),
  validator('json', DeleteHubContentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
