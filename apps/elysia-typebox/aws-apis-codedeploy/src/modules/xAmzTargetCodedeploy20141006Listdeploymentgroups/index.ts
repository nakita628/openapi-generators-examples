import { Elysia } from 'elysia'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameSchema,
  ApplicationNameRequiredExceptionSchema,
  DeploymentGroupNameSchema,
  DeploymentGroupsListSchema,
  InvalidApplicationNameExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListDeploymentGroupsInputSchema,
  ListDeploymentGroupsOutputSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006ListdeploymentgroupsModel } from './model'

export const xAmzTargetCodedeploy20141006Listdeploymentgroups = new Elysia()
  .model({
    ApplicationDoesNotExistException: ApplicationDoesNotExistExceptionSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationNameRequiredException: ApplicationNameRequiredExceptionSchema,
    DeploymentGroupName: DeploymentGroupNameSchema,
    DeploymentGroupsList: DeploymentGroupsListSchema,
    InvalidApplicationNameException: InvalidApplicationNameExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListDeploymentGroupsInput: ListDeploymentGroupsInputSchema,
    ListDeploymentGroupsOutput: ListDeploymentGroupsOutputSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentGroups',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetCodedeploy20141006ListdeploymentgroupsModel.ListDeploymentGroupsQuery,
      headers: XAmzTargetCodedeploy20141006ListdeploymentgroupsModel.ListDeploymentGroupsHeaders,
      body: 'ListDeploymentGroupsInput',
      response: {
        200: 'ListDeploymentGroupsOutput',
        480: 'ApplicationNameRequiredException',
        481: 'InvalidApplicationNameException',
        482: 'ApplicationDoesNotExistException',
        483: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Lists the deployment groups for an application registered with the IAM user or Amazon Web Services account.',
        operationId: 'ListDeploymentGroups',
      },
    },
  )
