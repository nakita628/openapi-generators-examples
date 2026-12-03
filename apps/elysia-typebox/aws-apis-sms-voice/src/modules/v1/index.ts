import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  BadRequestExceptionSchema,
  BooleanSchema,
  CallInstructionsMessageTypeSchema,
  CloudWatchLogsDestinationSchema,
  ConfigurationSetsSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CreateConfigurationSetResponseSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  DeleteConfigurationSetResponseSchema,
  EventDestinationSchema,
  EventDestinationsSchema,
  EventTypeSchema,
  EventTypesSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  InternalServiceErrorExceptionSchema,
  KinesisFirehoseDestinationSchema,
  LimitExceededExceptionSchema,
  ListConfigurationSetsResponseSchema,
  NextTokenStringSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  PlainTextMessageTypeSchema,
  SSMLMessageTypeSchema,
  SendVoiceMessageResponseSchema,
  SnsDestinationSchema,
  StringSchema,
  TooManyRequestsExceptionSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
  WordCharactersWithDelimitersSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    Boolean: BooleanSchema,
    CallInstructionsMessageType: CallInstructionsMessageTypeSchema,
    CloudWatchLogsDestination: CloudWatchLogsDestinationSchema,
    ConfigurationSets: ConfigurationSetsSchema,
    CreateConfigurationSetEventDestinationResponse:
      CreateConfigurationSetEventDestinationResponseSchema,
    CreateConfigurationSetResponse: CreateConfigurationSetResponseSchema,
    DeleteConfigurationSetEventDestinationResponse:
      DeleteConfigurationSetEventDestinationResponseSchema,
    DeleteConfigurationSetResponse: DeleteConfigurationSetResponseSchema,
    EventDestination: EventDestinationSchema,
    EventDestinations: EventDestinationsSchema,
    EventType: EventTypeSchema,
    EventTypes: EventTypesSchema,
    GetConfigurationSetEventDestinationsResponse:
      GetConfigurationSetEventDestinationsResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    KinesisFirehoseDestination: KinesisFirehoseDestinationSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListConfigurationSetsResponse: ListConfigurationSetsResponseSchema,
    NextTokenString: NextTokenStringSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PlainTextMessageType: PlainTextMessageTypeSchema,
    SSMLMessageType: SSMLMessageTypeSchema,
    SendVoiceMessageResponse: SendVoiceMessageResponseSchema,
    SnsDestination: SnsDestinationSchema,
    String: StringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateConfigurationSetEventDestinationResponse:
      UpdateConfigurationSetEventDestinationResponseSchema,
    WordCharactersWithDelimiters: WordCharactersWithDelimitersSchema,
  })
  .get('/v1/sms-voice/configuration-sets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListConfigurationSetsQuery,
    headers: V1Model.ListConfigurationSetsHeaders,
    response: {
      200: 'ListConfigurationSetsResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
      482: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'List all of the configuration sets associated with your Amazon Pinpoint account in the current region.',
      operationId: 'ListConfigurationSets',
    },
  })
  .post('/v1/sms-voice/configuration-sets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.CreateConfigurationSetHeaders,
    body: V1Model.CreateConfigurationSetBody,
    response: {
      200: 'CreateConfigurationSetResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
      482: 'LimitExceededException',
      483: 'InternalServiceErrorException',
      484: 'AlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        'Create a new configuration set. After you create the configuration set, you can add one or more event destinations to it.',
      operationId: 'CreateConfigurationSet',
    },
  })
  .get(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetConfigurationSetEventDestinationsParams,
      headers: V1Model.GetConfigurationSetEventDestinationsHeaders,
      response: {
        200: 'GetConfigurationSetEventDestinationsResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
        483: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description:
          'Obtain information about an event destination, including the types of events it reports, the Amazon Resource Name (ARN) of the destination, and the name of the event destination.',
        operationId: 'GetConfigurationSetEventDestinations',
      },
    },
  )
  .post(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.CreateConfigurationSetEventDestinationParams,
      headers: V1Model.CreateConfigurationSetEventDestinationHeaders,
      body: V1Model.CreateConfigurationSetEventDestinationBody,
      response: {
        200: 'CreateConfigurationSetEventDestinationResponse',
        480: 'BadRequestException',
        481: 'LimitExceededException',
        482: 'InternalServiceErrorException',
        483: 'NotFoundException',
        484: 'TooManyRequestsException',
        485: 'AlreadyExistsException',
      },
      detail: {
        tags: [],
        description: 'Create a new event destination in a configuration set.',
        operationId: 'CreateConfigurationSetEventDestination',
      },
    },
  )
  .delete('/v1/sms-voice/configuration-sets/:ConfigurationSetName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteConfigurationSetParams,
    headers: V1Model.DeleteConfigurationSetHeaders,
    response: {
      200: 'DeleteConfigurationSetResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description: 'Deletes an existing configuration set.',
      operationId: 'DeleteConfigurationSet',
    },
  })
  .put(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.UpdateConfigurationSetEventDestinationParams,
      headers: V1Model.UpdateConfigurationSetEventDestinationHeaders,
      body: V1Model.UpdateConfigurationSetEventDestinationBody,
      response: {
        200: 'UpdateConfigurationSetEventDestinationResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
        483: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description:
          'Update an event destination in a configuration set. An event destination is a location that you publish information about your voice calls to. For example, you can log an event to an Amazon CloudWatch destination when a call fails.',
        operationId: 'UpdateConfigurationSetEventDestination',
      },
    },
  )
  .delete(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.DeleteConfigurationSetEventDestinationParams,
      headers: V1Model.DeleteConfigurationSetEventDestinationHeaders,
      response: {
        200: 'DeleteConfigurationSetEventDestinationResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
        483: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'Deletes an event destination in a configuration set.',
        operationId: 'DeleteConfigurationSetEventDestination',
      },
    },
  )
  .post('/v1/sms-voice/voice/message', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.SendVoiceMessageHeaders,
    body: V1Model.SendVoiceMessageBody,
    response: {
      200: 'SendVoiceMessageResponse',
      480: 'TooManyRequestsException',
      481: 'BadRequestException',
      482: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description: "Create a new voice message and send it to a recipient's phone number.",
      operationId: 'SendVoiceMessage',
    },
  })
