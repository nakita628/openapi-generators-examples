import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceNotFoundSchema, DeleteFeatureGroupRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteFeatureGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteFeatureGroup',
  describeRoute({
    operationId: 'DeleteFeatureGroup',
    description:
      '<p>Delete the <code>FeatureGroup</code> and any data that was written to the <code>OnlineStore</code> of the <code>FeatureGroup</code>. Data cannot be accessed from the <code>OnlineStore</code> immediately after <code>DeleteFeatureGroup</code> is called. </p> <p>Data written into the <code>OfflineStore</code> will not be deleted. The Amazon Web Services Glue database and tables that are automatically created for your <code>OfflineStore</code> are not deleted. </p>',
    responses: {
      '200': { description: 'Success' },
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
      'x-amz-target': "'SageMaker.DeleteFeatureGroup'",
    }),
  ),
  validator('json', DeleteFeatureGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
