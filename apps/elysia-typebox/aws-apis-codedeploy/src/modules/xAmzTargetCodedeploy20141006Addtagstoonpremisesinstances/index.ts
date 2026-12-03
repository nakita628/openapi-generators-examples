import { Elysia, t } from 'elysia'
import {
  AddTagsToOnPremisesInstancesInputSchema,
  InstanceLimitExceededExceptionSchema,
  InstanceNameSchema,
  InstanceNameListSchema,
  InstanceNameRequiredExceptionSchema,
  InstanceNotRegisteredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  InvalidTagExceptionSchema,
  KeySchema,
  TagSchema,
  TagLimitExceededExceptionSchema,
  TagListSchema,
  TagRequiredExceptionSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006AddtagstoonpremisesinstancesModel } from './model'

export const xAmzTargetCodedeploy20141006Addtagstoonpremisesinstances = new Elysia()
  .model({
    AddTagsToOnPremisesInstancesInput: AddTagsToOnPremisesInstancesInputSchema,
    InstanceLimitExceededException: InstanceLimitExceededExceptionSchema,
    InstanceName: InstanceNameSchema,
    InstanceNameList: InstanceNameListSchema,
    InstanceNameRequiredException: InstanceNameRequiredExceptionSchema,
    InstanceNotRegisteredException: InstanceNotRegisteredExceptionSchema,
    InvalidInstanceNameException: InvalidInstanceNameExceptionSchema,
    InvalidTagException: InvalidTagExceptionSchema,
    Key: KeySchema,
    Tag: TagSchema,
    TagLimitExceededException: TagLimitExceededExceptionSchema,
    TagList: TagListSchema,
    TagRequiredException: TagRequiredExceptionSchema,
    Value: ValueSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.AddTagsToOnPremisesInstances',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodedeploy20141006AddtagstoonpremisesinstancesModel.AddTagsToOnPremisesInstancesHeaders,
      body: 'AddTagsToOnPremisesInstancesInput',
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
        description: 'Adds tags to on-premises instances.',
        operationId: 'AddTagsToOnPremisesInstances',
      },
    },
  )
