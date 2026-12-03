import { Elysia, t } from 'elysia'
import {
  IamArnRequiredExceptionSchema,
  IamSessionArnSchema,
  IamSessionArnAlreadyRegisteredExceptionSchema,
  IamUserArnSchema,
  IamUserArnAlreadyRegisteredExceptionSchema,
  IamUserArnRequiredExceptionSchema,
  InstanceNameSchema,
  InstanceNameAlreadyRegisteredExceptionSchema,
  InstanceNameRequiredExceptionSchema,
  InvalidIamSessionArnExceptionSchema,
  InvalidIamUserArnExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  MultipleIamArnsProvidedExceptionSchema,
  RegisterOnPremisesInstanceInputSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006RegisteronpremisesinstanceModel } from './model'

export const xAmzTargetCodedeploy20141006Registeronpremisesinstance = new Elysia()
  .model({
    IamArnRequiredException: IamArnRequiredExceptionSchema,
    IamSessionArn: IamSessionArnSchema,
    IamSessionArnAlreadyRegisteredException: IamSessionArnAlreadyRegisteredExceptionSchema,
    IamUserArn: IamUserArnSchema,
    IamUserArnAlreadyRegisteredException: IamUserArnAlreadyRegisteredExceptionSchema,
    IamUserArnRequiredException: IamUserArnRequiredExceptionSchema,
    InstanceName: InstanceNameSchema,
    InstanceNameAlreadyRegisteredException: InstanceNameAlreadyRegisteredExceptionSchema,
    InstanceNameRequiredException: InstanceNameRequiredExceptionSchema,
    InvalidIamSessionArnException: InvalidIamSessionArnExceptionSchema,
    InvalidIamUserArnException: InvalidIamUserArnExceptionSchema,
    InvalidInstanceNameException: InvalidInstanceNameExceptionSchema,
    MultipleIamArnsProvidedException: MultipleIamArnsProvidedExceptionSchema,
    RegisterOnPremisesInstanceInput: RegisterOnPremisesInstanceInputSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.RegisterOnPremisesInstance',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodedeploy20141006RegisteronpremisesinstanceModel.RegisterOnPremisesInstanceHeaders,
      body: 'RegisterOnPremisesInstanceInput',
      response: {
        200: t.Void(),
        480: 'InstanceNameAlreadyRegisteredException',
        481: 'IamArnRequiredException',
        482: 'IamSessionArnAlreadyRegisteredException',
        483: 'IamUserArnAlreadyRegisteredException',
        484: 'InstanceNameRequiredException',
        485: 'IamUserArnRequiredException',
        486: 'InvalidInstanceNameException',
        487: 'InvalidIamSessionArnException',
        488: 'InvalidIamUserArnException',
        489: 'MultipleIamArnsProvidedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Registers an on-premises instance.</p> <note> <p>Only one IAM ARN (an IAM session ARN or IAM user ARN) is supported in the request. You cannot use both.</p> </note>',
        operationId: 'RegisterOnPremisesInstance',
      },
    },
  )
