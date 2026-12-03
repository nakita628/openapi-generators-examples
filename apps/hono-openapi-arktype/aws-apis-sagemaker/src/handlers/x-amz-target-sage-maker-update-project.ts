import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UpdateProjectOutputSchema, UpdateProjectInputSchema } from '../components'

export const xAmzTargetSageMakerUpdateProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateProject',
  describeRoute({
    operationId: 'UpdateProject',
    description:
      '<p>Updates a machine learning (ML) project that is created from a template that sets up an ML pipeline from training to deploying an approved model.</p> <note> <p>You must not update a project that is in use. If you update the <code>ServiceCatalogProvisioningUpdateDetails</code> of a project that is active or being created, or updated, you may lose resources already created by the project.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateProjectOutputSchema) } },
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
      'x-amz-target': "'SageMaker.UpdateProject'",
    }),
  ),
  validator('json', UpdateProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
