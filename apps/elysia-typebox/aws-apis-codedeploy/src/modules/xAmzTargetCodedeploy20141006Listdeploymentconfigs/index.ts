import { Elysia } from 'elysia'
import {
  DeploymentConfigNameSchema,
  DeploymentConfigsListSchema,
  InvalidNextTokenExceptionSchema,
  ListDeploymentConfigsInputSchema,
  ListDeploymentConfigsOutputSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006ListdeploymentconfigsModel } from './model'

export const xAmzTargetCodedeploy20141006Listdeploymentconfigs = new Elysia()
  .model({
    DeploymentConfigName: DeploymentConfigNameSchema,
    DeploymentConfigsList: DeploymentConfigsListSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListDeploymentConfigsInput: ListDeploymentConfigsInputSchema,
    ListDeploymentConfigsOutput: ListDeploymentConfigsOutputSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentConfigs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetCodedeploy20141006ListdeploymentconfigsModel.ListDeploymentConfigsQuery,
      headers: XAmzTargetCodedeploy20141006ListdeploymentconfigsModel.ListDeploymentConfigsHeaders,
      body: 'ListDeploymentConfigsInput',
      response: { 200: 'ListDeploymentConfigsOutput', 480: 'InvalidNextTokenException' },
      detail: {
        tags: [],
        description:
          'Lists the deployment configurations with the IAM user or Amazon Web Services account.',
        operationId: 'ListDeploymentConfigs',
      },
    },
  )
