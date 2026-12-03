import { Elysia } from 'elysia'
import {
  ArnSchema,
  CommsProtocolSchema,
  ConferenceProviderTypeSchema,
  CountryCodeSchema,
  EndpointSchema,
  IPDialInSchema,
  MeetingSettingSchema,
  NotFoundExceptionSchema,
  OneClickIdDelaySchema,
  OneClickPinDelaySchema,
  OutboundPhoneNumberSchema,
  PSTNDialInSchema,
  RequirePinSchema,
  UpdateConferenceProviderRequestSchema,
  UpdateConferenceProviderResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdateconferenceproviderModel } from './model'

export const xAmzTargetAlexaforbusinessUpdateconferenceprovider = new Elysia()
  .model({
    Arn: ArnSchema,
    CommsProtocol: CommsProtocolSchema,
    ConferenceProviderType: ConferenceProviderTypeSchema,
    CountryCode: CountryCodeSchema,
    Endpoint: EndpointSchema,
    IPDialIn: IPDialInSchema,
    MeetingSetting: MeetingSettingSchema,
    NotFoundException: NotFoundExceptionSchema,
    OneClickIdDelay: OneClickIdDelaySchema,
    OneClickPinDelay: OneClickPinDelaySchema,
    OutboundPhoneNumber: OutboundPhoneNumberSchema,
    PSTNDialIn: PSTNDialInSchema,
    RequirePin: RequirePinSchema,
    UpdateConferenceProviderRequest: UpdateConferenceProviderRequestSchema,
    UpdateConferenceProviderResponse: UpdateConferenceProviderResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessUpdateconferenceproviderModel.UpdateConferenceProviderHeaders,
    body: 'UpdateConferenceProviderRequest',
    response: { 200: 'UpdateConferenceProviderResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: "Updates an existing conference provider's settings.",
      operationId: 'UpdateConferenceProvider',
    },
  })
