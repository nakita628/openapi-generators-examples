import { Elysia, t } from 'elysia'
import {
  DeregisterOnPremisesInstanceInputSchema,
  InstanceNameSchema,
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006DeregisteronpremisesinstanceModel } from './model'

export const xAmzTargetCodedeploy20141006Deregisteronpremisesinstance = new Elysia()
  .model({
    DeregisterOnPremisesInstanceInput: DeregisterOnPremisesInstanceInputSchema,
    InstanceName: InstanceNameSchema,
    InstanceNameRequiredException: InstanceNameRequiredExceptionSchema,
    InvalidInstanceNameException: InvalidInstanceNameExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.DeregisterOnPremisesInstance',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodedeploy20141006DeregisteronpremisesinstanceModel.DeregisterOnPremisesInstanceHeaders,
      body: 'DeregisterOnPremisesInstanceInput',
      response: {
        200: t.Void(),
        480: 'InstanceNameRequiredException',
        481: 'InvalidInstanceNameException',
      },
      detail: {
        tags: [],
        description: 'Deregisters an on-premises instance.',
        operationId: 'DeregisterOnPremisesInstance',
      },
    },
  )
