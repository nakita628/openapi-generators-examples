import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeDeploy_20141006.DeleteResourcesByExternalId'),
    }),
  ),
  validator('json', DeleteResourcesByExternalIdInputSchema),
  (c) => { throw new Error('Not implemented') },
)
