import { Elysia } from 'elysia'
import {
  GetOnPremisesInstanceInputSchema,
  GetOnPremisesInstanceOutputSchema,
  IamSessionArnSchema,
  IamUserArnSchema,
  InstanceArnSchema,
  InstanceInfoSchema,
  InstanceNameSchema,
  InstanceNameRequiredExceptionSchema,
  InstanceNotRegisteredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  KeySchema,
  TagSchema,
  TagListSchema,
  TimestampSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006GetonpremisesinstanceModel } from './model'

export const xAmzTargetCodedeploy20141006Getonpremisesinstance = new Elysia()
  .model({
    GetOnPremisesInstanceInput: GetOnPremisesInstanceInputSchema,
    GetOnPremisesInstanceOutput: GetOnPremisesInstanceOutputSchema,
    IamSessionArn: IamSessionArnSchema,
    IamUserArn: IamUserArnSchema,
    InstanceArn: InstanceArnSchema,
    InstanceInfo: InstanceInfoSchema,
    InstanceName: InstanceNameSchema,
    InstanceNameRequiredException: InstanceNameRequiredExceptionSchema,
    InstanceNotRegisteredException: InstanceNotRegisteredExceptionSchema,
    InvalidInstanceNameException: InvalidInstanceNameExceptionSchema,
    Key: KeySchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    Timestamp: TimestampSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.GetOnPremisesInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006GetonpremisesinstanceModel.GetOnPremisesInstanceHeaders,
    body: 'GetOnPremisesInstanceInput',
    response: {
      200: 'GetOnPremisesInstanceOutput',
      480: 'InstanceNameRequiredException',
      481: 'InstanceNotRegisteredException',
      482: 'InvalidInstanceNameException',
    },
    detail: {
      tags: [],
      description: ' Gets information about an on-premises instance. ',
      operationId: 'GetOnPremisesInstance',
    },
  })
