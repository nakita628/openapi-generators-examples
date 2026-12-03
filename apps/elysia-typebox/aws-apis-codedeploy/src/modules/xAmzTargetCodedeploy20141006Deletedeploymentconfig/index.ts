import { Elysia, t } from 'elysia'
import {
  DeleteDeploymentConfigInputSchema,
  DeploymentConfigInUseExceptionSchema,
  DeploymentConfigNameSchema,
  DeploymentConfigNameRequiredExceptionSchema,
  InvalidDeploymentConfigNameExceptionSchema,
  InvalidOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006DeletedeploymentconfigModel } from './model'

export const xAmzTargetCodedeploy20141006Deletedeploymentconfig = new Elysia()
  .model({
    DeleteDeploymentConfigInput: DeleteDeploymentConfigInputSchema,
    DeploymentConfigInUseException: DeploymentConfigInUseExceptionSchema,
    DeploymentConfigName: DeploymentConfigNameSchema,
    DeploymentConfigNameRequiredException: DeploymentConfigNameRequiredExceptionSchema,
    InvalidDeploymentConfigNameException: InvalidDeploymentConfigNameExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006DeletedeploymentconfigModel.DeleteDeploymentConfigHeaders,
    body: 'DeleteDeploymentConfigInput',
    response: {
      200: t.Void(),
      480: 'InvalidDeploymentConfigNameException',
      481: 'DeploymentConfigNameRequiredException',
      482: 'DeploymentConfigInUseException',
      483: 'InvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a deployment configuration.</p> <note> <p>A deployment configuration cannot be deleted if it is currently in use. Predefined configurations cannot be deleted.</p> </note>',
      operationId: 'DeleteDeploymentConfig',
    },
  })
