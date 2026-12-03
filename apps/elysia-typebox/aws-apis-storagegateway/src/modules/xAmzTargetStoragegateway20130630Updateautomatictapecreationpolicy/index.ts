import { Elysia } from 'elysia'
import {
  AutomaticTapeCreationRuleSchema,
  AutomaticTapeCreationRulesSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  MinimumNumTapesSchema,
  PoolIdSchema,
  TapeBarcodePrefixSchema,
  TapeSizeSchema,
  UpdateAutomaticTapeCreationPolicyInputSchema,
  UpdateAutomaticTapeCreationPolicyOutputSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdateautomatictapecreationpolicyModel } from './model'

export const xAmzTargetStoragegateway20130630Updateautomatictapecreationpolicy = new Elysia()
  .model({
    AutomaticTapeCreationRule: AutomaticTapeCreationRuleSchema,
    AutomaticTapeCreationRules: AutomaticTapeCreationRulesSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    MinimumNumTapes: MinimumNumTapesSchema,
    PoolId: PoolIdSchema,
    TapeBarcodePrefix: TapeBarcodePrefixSchema,
    TapeSize: TapeSizeSchema,
    UpdateAutomaticTapeCreationPolicyInput: UpdateAutomaticTapeCreationPolicyInputSchema,
    UpdateAutomaticTapeCreationPolicyOutput: UpdateAutomaticTapeCreationPolicyOutputSchema,
    Boolean: BooleanSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630UpdateautomatictapecreationpolicyModel.UpdateAutomaticTapeCreationPolicyHeaders,
      body: 'UpdateAutomaticTapeCreationPolicyInput',
      response: {
        200: 'UpdateAutomaticTapeCreationPolicyOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the automatic tape creation policy of a gateway. Use this to update the policy with a new set of automatic tape creation rules. This is only supported for tape gateways.</p> <p>By default, there is no automatic tape creation policy.</p> <note> <p>A gateway can have only one automatic tape creation policy.</p> </note>',
        operationId: 'UpdateAutomaticTapeCreationPolicy',
      },
    },
  )
