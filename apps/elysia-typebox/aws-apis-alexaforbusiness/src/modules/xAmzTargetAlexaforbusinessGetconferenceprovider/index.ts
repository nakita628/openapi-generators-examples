import { Elysia } from 'elysia'
import {
  ArnSchema,
  CommsProtocolSchema,
  ConferenceProviderSchema,
  ConferenceProviderNameSchema,
  ConferenceProviderTypeSchema,
  CountryCodeSchema,
  EndpointSchema,
  GetConferenceProviderRequestSchema,
  GetConferenceProviderResponseSchema,
  IPDialInSchema,
  MeetingSettingSchema,
  NotFoundExceptionSchema,
  OneClickIdDelaySchema,
  OneClickPinDelaySchema,
  OutboundPhoneNumberSchema,
  PSTNDialInSchema,
  RequirePinSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetconferenceproviderModel } from './model'

export const xAmzTargetAlexaforbusinessGetconferenceprovider = new Elysia()
  .model({
    Arn: ArnSchema,
    CommsProtocol: CommsProtocolSchema,
    ConferenceProvider: ConferenceProviderSchema,
    ConferenceProviderName: ConferenceProviderNameSchema,
    ConferenceProviderType: ConferenceProviderTypeSchema,
    CountryCode: CountryCodeSchema,
    Endpoint: EndpointSchema,
    GetConferenceProviderRequest: GetConferenceProviderRequestSchema,
    GetConferenceProviderResponse: GetConferenceProviderResponseSchema,
    IPDialIn: IPDialInSchema,
    MeetingSetting: MeetingSettingSchema,
    NotFoundException: NotFoundExceptionSchema,
    OneClickIdDelay: OneClickIdDelaySchema,
    OneClickPinDelay: OneClickPinDelaySchema,
    OutboundPhoneNumber: OutboundPhoneNumberSchema,
    PSTNDialIn: PSTNDialInSchema,
    RequirePin: RequirePinSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetConferenceProvider', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetconferenceproviderModel.GetConferenceProviderHeaders,
    body: 'GetConferenceProviderRequest',
    response: { 200: 'GetConferenceProviderResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Gets details about a specific conference provider.',
      operationId: 'GetConferenceProvider',
    },
  })
