import { Elysia } from 'elysia'
import {
  ArnSchema,
  CommsProtocolSchema,
  ConferenceProviderSchema,
  ConferenceProviderNameSchema,
  ConferenceProviderTypeSchema,
  ConferenceProvidersListSchema,
  CountryCodeSchema,
  EndpointSchema,
  IPDialInSchema,
  ListConferenceProvidersRequestSchema,
  ListConferenceProvidersResponseSchema,
  MaxResultsSchema,
  MeetingSettingSchema,
  NextTokenSchema,
  OneClickIdDelaySchema,
  OneClickPinDelaySchema,
  OutboundPhoneNumberSchema,
  PSTNDialInSchema,
  RequirePinSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessListconferenceprovidersModel } from './model'

export const xAmzTargetAlexaforbusinessListconferenceproviders = new Elysia()
  .model({
    Arn: ArnSchema,
    CommsProtocol: CommsProtocolSchema,
    ConferenceProvider: ConferenceProviderSchema,
    ConferenceProviderName: ConferenceProviderNameSchema,
    ConferenceProviderType: ConferenceProviderTypeSchema,
    ConferenceProvidersList: ConferenceProvidersListSchema,
    CountryCode: CountryCodeSchema,
    Endpoint: EndpointSchema,
    IPDialIn: IPDialInSchema,
    ListConferenceProvidersRequest: ListConferenceProvidersRequestSchema,
    ListConferenceProvidersResponse: ListConferenceProvidersResponseSchema,
    MaxResults: MaxResultsSchema,
    MeetingSetting: MeetingSettingSchema,
    NextToken: NextTokenSchema,
    OneClickIdDelay: OneClickIdDelaySchema,
    OneClickPinDelay: OneClickPinDelaySchema,
    OutboundPhoneNumber: OutboundPhoneNumberSchema,
    PSTNDialIn: PSTNDialInSchema,
    RequirePin: RequirePinSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAlexaforbusinessListconferenceprovidersModel.ListConferenceProvidersQuery,
      headers:
        XAmzTargetAlexaforbusinessListconferenceprovidersModel.ListConferenceProvidersHeaders,
      body: 'ListConferenceProvidersRequest',
      response: { 200: 'ListConferenceProvidersResponse' },
      detail: {
        tags: [],
        description: 'Lists conference providers under a specific AWS account.',
        operationId: 'ListConferenceProviders',
      },
    },
  )
