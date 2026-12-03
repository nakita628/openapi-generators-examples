import { Elysia } from 'elysia'
import {
  AutomaticTapeCreationPolicyInfoSchema,
  AutomaticTapeCreationPolicyInfosSchema,
  AutomaticTapeCreationRuleSchema,
  AutomaticTapeCreationRulesSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListAutomaticTapeCreationPoliciesInputSchema,
  ListAutomaticTapeCreationPoliciesOutputSchema,
  MinimumNumTapesSchema,
  PoolIdSchema,
  TapeBarcodePrefixSchema,
  TapeSizeSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListautomatictapecreationpoliciesModel } from './model'

export const xAmzTargetStoragegateway20130630Listautomatictapecreationpolicies = new Elysia()
  .model({
    AutomaticTapeCreationPolicyInfo: AutomaticTapeCreationPolicyInfoSchema,
    AutomaticTapeCreationPolicyInfos: AutomaticTapeCreationPolicyInfosSchema,
    AutomaticTapeCreationRule: AutomaticTapeCreationRuleSchema,
    AutomaticTapeCreationRules: AutomaticTapeCreationRulesSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListAutomaticTapeCreationPoliciesInput: ListAutomaticTapeCreationPoliciesInputSchema,
    ListAutomaticTapeCreationPoliciesOutput: ListAutomaticTapeCreationPoliciesOutputSchema,
    MinimumNumTapes: MinimumNumTapesSchema,
    PoolId: PoolIdSchema,
    TapeBarcodePrefix: TapeBarcodePrefixSchema,
    TapeSize: TapeSizeSchema,
    Boolean: BooleanSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630ListautomatictapecreationpoliciesModel.ListAutomaticTapeCreationPoliciesHeaders,
      body: 'ListAutomaticTapeCreationPoliciesInput',
      response: {
        200: 'ListAutomaticTapeCreationPoliciesOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the automatic tape creation policies for a gateway. If there are no automatic tape creation policies for the gateway, it returns an empty list.</p> <p>This operation is only supported for tape gateways.</p>',
        operationId: 'ListAutomaticTapeCreationPolicies',
      },
    },
  )
