import { Elysia } from 'elysia'
import {
  DeleteAutomaticTapeCreationPolicyInputSchema,
  DeleteAutomaticTapeCreationPolicyOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DeleteautomatictapecreationpolicyModel } from './model'

export const xAmzTargetStoragegateway20130630Deleteautomatictapecreationpolicy = new Elysia()
  .model({
    DeleteAutomaticTapeCreationPolicyInput: DeleteAutomaticTapeCreationPolicyInputSchema,
    DeleteAutomaticTapeCreationPolicyOutput: DeleteAutomaticTapeCreationPolicyOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DeleteautomatictapecreationpolicyModel.DeleteAutomaticTapeCreationPolicyHeaders,
      body: 'DeleteAutomaticTapeCreationPolicyInput',
      response: {
        200: 'DeleteAutomaticTapeCreationPolicyOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Deletes the automatic tape creation policy of a gateway. If you delete this policy, new virtual tapes must be created manually. Use the Amazon Resource Name (ARN) of the gateway in your request to remove the policy.',
        operationId: 'DeleteAutomaticTapeCreationPolicy',
      },
    },
  )
