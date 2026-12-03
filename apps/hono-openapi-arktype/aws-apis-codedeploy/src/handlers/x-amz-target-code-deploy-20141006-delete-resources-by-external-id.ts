import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DeleteResourcesByExternalIdOutputSchema,
  DeleteResourcesByExternalIdInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteResourcesByExternalId',
  describeRoute({
    operationId: 'DeleteResourcesByExternalId',
    description: 'Deletes resources linked to an external ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteResourcesByExternalIdOutputSchema) },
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
      'x-amz-target': "'CodeDeploy_20141006.DeleteResourcesByExternalId'",
    }),
  ),
  validator('json', DeleteResourcesByExternalIdInputSchema),
  (c) => { throw new Error('Not implemented') },
)
