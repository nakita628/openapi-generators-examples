import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  CreateReturnShippingLabelRequestSchema,
  CreateReturnShippingLabelResultSchema,
  InvalidInputCombinationExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  JobIdSchema,
  ReturnShippingLabelAlreadyExistsExceptionSchema,
  ShippingLabelStatusSchema,
  ShippingOptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceCreatereturnshippinglabelModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceCreatereturnshippinglabel = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    CreateReturnShippingLabelRequest: CreateReturnShippingLabelRequestSchema,
    CreateReturnShippingLabelResult: CreateReturnShippingLabelResultSchema,
    InvalidInputCombinationException: InvalidInputCombinationExceptionSchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    JobId: JobIdSchema,
    ReturnShippingLabelAlreadyExistsException: ReturnShippingLabelAlreadyExistsExceptionSchema,
    ShippingLabelStatus: ShippingLabelStatusSchema,
    ShippingOption: ShippingOptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceCreatereturnshippinglabelModel.CreateReturnShippingLabelHeaders,
      body: 'CreateReturnShippingLabelRequest',
      response: {
        200: 'CreateReturnShippingLabelResult',
        480: 'InvalidResourceException',
        481: 'InvalidJobStateException',
        482: 'InvalidInputCombinationException',
        483: 'ConflictException',
        484: 'ReturnShippingLabelAlreadyExistsException',
      },
      detail: {
        tags: [],
        description:
          'Creates a shipping label that will be used to return the Snow device to Amazon Web Services.',
        operationId: 'CreateReturnShippingLabel',
      },
    },
  )
