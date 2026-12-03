import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  GetDeploymentOutputSchema,
  GetDeploymentInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006GetDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeployment',
  describeRoute({
    operationId: 'GetDeployment',
    description:
      '<p>Gets information about a deployment.</p> <note> <p> The <code>content</code> property of the <code>appSpecContent</code> object in the returned revision is always null. Use <code>GetApplicationRevision</code> and the <code>sha256</code> property of the returned <code>appSpecContent</code> object to get the content of the deployment’s AppSpec file. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeploymentOutputSchema) } },
      },
      '480': {
        description: 'DeploymentIdRequiredException',
        content: { 'application/json': { schema: resolver(DeploymentIdRequiredExceptionSchema) } },
      },
      '481': {
        description: 'InvalidDeploymentIdException',
        content: { 'application/json': { schema: resolver(InvalidDeploymentIdExceptionSchema) } },
      },
      '482': {
        description: 'DeploymentDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentDoesNotExistExceptionSchema) },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.GetDeployment'),
    }),
  ),
  validator('json', GetDeploymentInputSchema),
  (c) => { throw new Error('Not implemented') },
)
