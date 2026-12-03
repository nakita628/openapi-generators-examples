import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ResourceInUseSchema,
  DeleteStudioLifecycleConfigRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteStudioLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig',
  describeRoute({
    operationId: 'DeleteStudioLifecycleConfig',
    description:
      'Deletes the Studio Lifecycle Configuration. In order to delete the Lifecycle Configuration, there must be no running apps using the Lifecycle Configuration. You must also remove the Lifecycle Configuration from UserSettings in all Domains and UserProfiles.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '481': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': "'SageMaker.DeleteStudioLifecycleConfig'",
    }),
  ),
  validator('json', DeleteStudioLifecycleConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
