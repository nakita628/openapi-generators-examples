import { Elysia, t } from 'elysia'
import {
  InstanceLimitExceededExceptionSchema,
  InstanceNameSchema,
  InstanceNameListSchema,
  InstanceNameRequiredExceptionSchema,
  InstanceNotRegisteredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  InvalidTagExceptionSchema,
  KeySchema,
  RemoveTagsFromOnPremisesInstancesInputSchema,
  TagSchema,
  TagLimitExceededExceptionSchema,
  TagListSchema,
  TagRequiredExceptionSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006RemovetagsfromonpremisesinstancesModel } from './model'

export const xAmzTargetCodedeploy20141006Removetagsfromonpremisesinstances = new Elysia()
  .model({
    InstanceLimitExceededException: InstanceLimitExceededExceptionSchema,
    InstanceName: InstanceNameSchema,
    InstanceNameList: InstanceNameListSchema,
    InstanceNameRequiredException: InstanceNameRequiredExceptionSchema,
    InstanceNotRegisteredException: InstanceNotRegisteredExceptionSchema,
    InvalidInstanceNameException: InvalidInstanceNameExceptionSchema,
    InvalidTagException: InvalidTagExceptionSchema,
    Key: KeySchema,
    RemoveTagsFromOnPremisesInstancesInput: RemoveTagsFromOnPremisesInstancesInputSchema,
    Tag: TagSchema,
    TagLimitExceededException: TagLimitExceededExceptionSchema,
    TagList: TagListSchema,
    TagRequiredException: TagRequiredExceptionSchema,
    Value: ValueSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodedeploy20141006RemovetagsfromonpremisesinstancesModel.RemoveTagsFromOnPremisesInstancesHeaders,
      body: 'RemoveTagsFromOnPremisesInstancesInput',
      response: {
        200: t.Void(),
        480: 'InstanceNameRequiredException',
        481: 'InvalidInstanceNameException',
        482: 'TagRequiredException',
        483: 'InvalidTagException',
        484: 'TagLimitExceededException',
        485: 'InstanceLimitExceededException',
        486: 'InstanceNotRegisteredException',
      },
      detail: {
        tags: [],
        description: 'Removes one or more tags from one or more on-premises instances.',
        operationId: 'RemoveTagsFromOnPremisesInstances',
      },
    },
  )
