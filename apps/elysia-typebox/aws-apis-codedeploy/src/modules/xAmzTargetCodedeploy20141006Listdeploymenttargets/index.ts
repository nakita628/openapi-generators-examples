import { Elysia } from 'elysia'
import {
  DeploymentDoesNotExistExceptionSchema,
  DeploymentIdSchema,
  DeploymentIdRequiredExceptionSchema,
  DeploymentNotStartedExceptionSchema,
  FilterValueSchema,
  FilterValueListSchema,
  InvalidDeploymentIdExceptionSchema,
  InvalidDeploymentInstanceTypeExceptionSchema,
  InvalidInstanceStatusExceptionSchema,
  InvalidInstanceTypeExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListDeploymentTargetsInputSchema,
  ListDeploymentTargetsOutputSchema,
  NextTokenSchema,
  TargetFiltersSchema,
  TargetIdSchema,
  TargetIdListSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006ListdeploymenttargetsModel } from './model'

export const xAmzTargetCodedeploy20141006Listdeploymenttargets = new Elysia()
  .model({
    DeploymentDoesNotExistException: DeploymentDoesNotExistExceptionSchema,
    DeploymentId: DeploymentIdSchema,
    DeploymentIdRequiredException: DeploymentIdRequiredExceptionSchema,
    DeploymentNotStartedException: DeploymentNotStartedExceptionSchema,
    FilterValue: FilterValueSchema,
    FilterValueList: FilterValueListSchema,
    InvalidDeploymentIdException: InvalidDeploymentIdExceptionSchema,
    InvalidDeploymentInstanceTypeException: InvalidDeploymentInstanceTypeExceptionSchema,
    InvalidInstanceStatusException: InvalidInstanceStatusExceptionSchema,
    InvalidInstanceTypeException: InvalidInstanceTypeExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListDeploymentTargetsInput: ListDeploymentTargetsInputSchema,
    ListDeploymentTargetsOutput: ListDeploymentTargetsOutputSchema,
    NextToken: NextTokenSchema,
    TargetFilters: TargetFiltersSchema,
    TargetId: TargetIdSchema,
    TargetIdList: TargetIdListSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentTargets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006ListdeploymenttargetsModel.ListDeploymentTargetsHeaders,
    body: 'ListDeploymentTargetsInput',
    response: {
      200: 'ListDeploymentTargetsOutput',
      480: 'DeploymentIdRequiredException',
      481: 'DeploymentDoesNotExistException',
      482: 'DeploymentNotStartedException',
      483: 'InvalidNextTokenException',
      484: 'InvalidDeploymentIdException',
      485: 'InvalidInstanceStatusException',
      486: 'InvalidInstanceTypeException',
      487: 'InvalidDeploymentInstanceTypeException',
    },
    detail: {
      tags: [],
      description: ' Returns an array of target IDs that are associated a deployment. ',
      operationId: 'ListDeploymentTargets',
    },
  })
