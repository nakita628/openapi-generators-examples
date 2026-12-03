import { Elysia } from 'elysia'
import {
  BatchGetOnPremisesInstancesInputSchema,
  BatchGetOnPremisesInstancesOutputSchema,
  BatchLimitExceededExceptionSchema,
  IamSessionArnSchema,
  IamUserArnSchema,
  InstanceArnSchema,
  InstanceInfoSchema,
  InstanceInfoListSchema,
  InstanceNameSchema,
  InstanceNameListSchema,
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  KeySchema,
  TagSchema,
  TagListSchema,
  TimestampSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006BatchgetonpremisesinstancesModel } from './model'

export const xAmzTargetCodedeploy20141006Batchgetonpremisesinstances = new Elysia()
  .model({
    BatchGetOnPremisesInstancesInput: BatchGetOnPremisesInstancesInputSchema,
    BatchGetOnPremisesInstancesOutput: BatchGetOnPremisesInstancesOutputSchema,
    BatchLimitExceededException: BatchLimitExceededExceptionSchema,
    IamSessionArn: IamSessionArnSchema,
    IamUserArn: IamUserArnSchema,
    InstanceArn: InstanceArnSchema,
    InstanceInfo: InstanceInfoSchema,
    InstanceInfoList: InstanceInfoListSchema,
    InstanceName: InstanceNameSchema,
    InstanceNameList: InstanceNameListSchema,
    InstanceNameRequiredException: InstanceNameRequiredExceptionSchema,
    InvalidInstanceNameException: InvalidInstanceNameExceptionSchema,
    Key: KeySchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    Timestamp: TimestampSchema,
    Value: ValueSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.BatchGetOnPremisesInstances',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodedeploy20141006BatchgetonpremisesinstancesModel.BatchGetOnPremisesInstancesHeaders,
      body: 'BatchGetOnPremisesInstancesInput',
      response: {
        200: 'BatchGetOnPremisesInstancesOutput',
        480: 'InstanceNameRequiredException',
        481: 'InvalidInstanceNameException',
        482: 'BatchLimitExceededException',
      },
      detail: {
        tags: [],
        description:
          'Gets information about one or more on-premises instances. The maximum number of on-premises instances that can be returned is 25.',
        operationId: 'BatchGetOnPremisesInstances',
      },
    },
  )
