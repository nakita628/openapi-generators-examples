import { Elysia } from 'elysia'
import {
  ActivateGatewayInputSchema,
  ActivateGatewayOutputSchema,
  ActivationKeySchema,
  GatewayARNSchema,
  GatewayNameSchema,
  GatewayTimezoneSchema,
  GatewayTypeSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  MediumChangerTypeSchema,
  RegionIdSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TapeDriveTypeSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ActivategatewayModel } from './model'

export const xAmzTargetStoragegateway20130630Activategateway = new Elysia()
  .model({
    ActivateGatewayInput: ActivateGatewayInputSchema,
    ActivateGatewayOutput: ActivateGatewayOutputSchema,
    ActivationKey: ActivationKeySchema,
    GatewayARN: GatewayARNSchema,
    GatewayName: GatewayNameSchema,
    GatewayTimezone: GatewayTimezoneSchema,
    GatewayType: GatewayTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    MediumChangerType: MediumChangerTypeSchema,
    RegionId: RegionIdSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TapeDriveType: TapeDriveTypeSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.ActivateGateway', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630ActivategatewayModel.ActivateGatewayHeaders,
    body: 'ActivateGatewayInput',
    response: {
      200: 'ActivateGatewayOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Activates the gateway you previously deployed on your host. In the activation process, you specify information such as the Amazon Web Services Region that you want to use for storing snapshots or tapes, the time zone for scheduled snapshots the gateway snapshot schedule window, an activation key, and a name for your gateway. The activation process also associates your gateway with your account. For more information, see <a>UpdateGatewayInformation</a>.</p> <note> <p>You must turn on the gateway VM before you can activate your gateway.</p> </note>',
      operationId: 'ActivateGateway',
    },
  })
