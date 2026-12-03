import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ArnSchema,
  ClientRequestTokenSchema,
  CommsProtocolSchema,
  ConferenceProviderNameSchema,
  ConferenceProviderTypeSchema,
  CountryCodeSchema,
  CreateConferenceProviderRequestSchema,
  CreateConferenceProviderResponseSchema,
  EndpointSchema,
  IPDialInSchema,
  MeetingSettingSchema,
  OneClickIdDelaySchema,
  OneClickPinDelaySchema,
  OutboundPhoneNumberSchema,
  PSTNDialInSchema,
  RequirePinSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessCreateconferenceproviderModel } from './model'

export const xAmzTargetAlexaforbusinessCreateconferenceprovider = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CommsProtocol: CommsProtocolSchema,
    ConferenceProviderName: ConferenceProviderNameSchema,
    ConferenceProviderType: ConferenceProviderTypeSchema,
    CountryCode: CountryCodeSchema,
    CreateConferenceProviderRequest: CreateConferenceProviderRequestSchema,
    CreateConferenceProviderResponse: CreateConferenceProviderResponseSchema,
    Endpoint: EndpointSchema,
    IPDialIn: IPDialInSchema,
    MeetingSetting: MeetingSettingSchema,
    OneClickIdDelay: OneClickIdDelaySchema,
    OneClickPinDelay: OneClickPinDelaySchema,
    OutboundPhoneNumber: OutboundPhoneNumberSchema,
    PSTNDialIn: PSTNDialInSchema,
    RequirePin: RequirePinSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessCreateconferenceproviderModel.CreateConferenceProviderHeaders,
    body: 'CreateConferenceProviderRequest',
    response: { 200: 'CreateConferenceProviderResponse', 480: 'AlreadyExistsException' },
    detail: {
      tags: [],
      description: "Adds a new conference provider under the user's AWS account.",
      operationId: 'CreateConferenceProvider',
    },
  })
