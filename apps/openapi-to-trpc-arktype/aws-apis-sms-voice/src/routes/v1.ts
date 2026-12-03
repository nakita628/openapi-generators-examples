import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  CallInstructionsMessageTypeSchema,
  CloudWatchLogsDestinationSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CreateConfigurationSetResponseSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  DeleteConfigurationSetResponseSchema,
  EventTypesSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  KinesisFirehoseDestinationSchema,
  ListConfigurationSetsResponseSchema,
  PlainTextMessageTypeSchema,
  SSMLMessageTypeSchema,
  SendVoiceMessageResponseSchema,
  SnsDestinationSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1SmsVoiceConfigurationSets: t.procedure
    .input(type({ 'NextToken?': 'string', 'PageSize?': 'string' }))
    .output(ListConfigurationSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SmsVoiceConfigurationSets: t.procedure
    .input(
      type({
        'ConfigurationSetName?': type('string').describe(
          'The name that you want to give the configuration set.',
        ),
      }),
    )
    .output(CreateConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(type({ ConfigurationSetName: 'string' }))
    .output(GetConfigurationSetEventDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(
      type({
        ConfigurationSetName: 'string',
        'EventDestination?': type({
          'CloudWatchLogsDestination?': CloudWatchLogsDestinationSchema,
          'Enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
            ),
          ),
          'KinesisFirehoseDestination?': KinesisFirehoseDestinationSchema,
          'MatchingEventTypes?': EventTypesSchema,
          'SnsDestination?': SnsDestinationSchema,
        }).describe('An object that defines a single event destination.'),
        'EventDestinationName?': type('string').describe(
          'A name that identifies the event destination.',
        ),
      }),
    )
    .output(CreateConfigurationSetEventDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SmsVoiceConfigurationSetsConfigurationSetName: t.procedure
    .input(type({ ConfigurationSetName: 'string' }))
    .output(DeleteConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(
        type({
          ConfigurationSetName: 'string',
          EventDestinationName: 'string',
          'EventDestination?': type({
            'CloudWatchLogsDestination?': CloudWatchLogsDestinationSchema,
            'Enabled?': type(BooleanSchema).and(
              type('unknown').describe(
                'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
              ),
            ),
            'KinesisFirehoseDestination?': KinesisFirehoseDestinationSchema,
            'MatchingEventTypes?': EventTypesSchema,
            'SnsDestination?': SnsDestinationSchema,
          }).describe('An object that defines a single event destination.'),
        }),
      )
      .output(UpdateConfigurationSetEventDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(type({ ConfigurationSetName: 'string', EventDestinationName: 'string' }))
      .output(DeleteConfigurationSetEventDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV1SmsVoiceVoiceMessage: t.procedure
    .input(
      type({
        'CallerId?': type('string').describe(
          "The phone number that appears on recipients' devices when they receive the message.",
        ),
        'ConfigurationSetName?': type('string').describe(
          'The name of the configuration set that you want to use to send the message.',
        ),
        'Content?': type({
          'CallInstructionsMessage?': CallInstructionsMessageTypeSchema,
          'PlainTextMessage?': PlainTextMessageTypeSchema,
          'SSMLMessage?': SSMLMessageTypeSchema,
        }).describe(
          'An object that contains a voice message and information about the recipient that you want to send it to.',
        ),
        'DestinationPhoneNumber?': type('string').describe(
          'The phone number that you want to send the voice message to.',
        ),
        'OriginationPhoneNumber?': type('string').describe(
          "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
        ),
      }),
    )
    .output(SendVoiceMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
