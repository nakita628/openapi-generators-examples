import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  CallInstructionsMessageTypeSchema,
  CloudWatchLogsDestinationSchema,
  EventTypesSchema,
  KinesisFirehoseDestinationSchema,
  PlainTextMessageTypeSchema,
  SSMLMessageTypeSchema,
  SnsDestinationSchema,
} from '../../components/schemas'

export const V1Model = {
  ListConfigurationSetsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    PageSize: t.Optional(t.String()),
  }),
  ListConfigurationSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationSetBody: t.Object({
    ConfigurationSetName: t.Optional(
      t.String({ description: 'The name that you want to give the configuration set.' }),
    ),
  }),
  GetConfigurationSetEventDestinationsParams: t.Object({ ConfigurationSetName: t.String() }),
  GetConfigurationSetEventDestinationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationSetEventDestinationParams: t.Object({ ConfigurationSetName: t.String() }),
  CreateConfigurationSetEventDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationSetEventDestinationBody: t.Object({
    EventDestination: t.Optional(
      t.Object(
        {
          CloudWatchLogsDestination: t.Optional(CloudWatchLogsDestinationSchema),
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          KinesisFirehoseDestination: t.Optional(KinesisFirehoseDestinationSchema),
          MatchingEventTypes: t.Optional(EventTypesSchema),
          SnsDestination: t.Optional(SnsDestinationSchema),
        },
        { description: 'An object that defines a single event destination.' },
      ),
    ),
    EventDestinationName: t.Optional(
      t.String({ description: 'A name that identifies the event destination.' }),
    ),
  }),
  DeleteConfigurationSetParams: t.Object({ ConfigurationSetName: t.String() }),
  DeleteConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationSetEventDestinationParams: t.Object({
    ConfigurationSetName: t.String(),
    EventDestinationName: t.String(),
  }),
  UpdateConfigurationSetEventDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationSetEventDestinationBody: t.Object({
    EventDestination: t.Optional(
      t.Object(
        {
          CloudWatchLogsDestination: t.Optional(CloudWatchLogsDestinationSchema),
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          KinesisFirehoseDestination: t.Optional(KinesisFirehoseDestinationSchema),
          MatchingEventTypes: t.Optional(EventTypesSchema),
          SnsDestination: t.Optional(SnsDestinationSchema),
        },
        { description: 'An object that defines a single event destination.' },
      ),
    ),
  }),
  DeleteConfigurationSetEventDestinationParams: t.Object({
    ConfigurationSetName: t.String(),
    EventDestinationName: t.String(),
  }),
  DeleteConfigurationSetEventDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendVoiceMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendVoiceMessageBody: t.Object({
    CallerId: t.Optional(
      t.String({
        description:
          "The phone number that appears on recipients' devices when they receive the message.",
      }),
    ),
    ConfigurationSetName: t.Optional(
      t.String({
        description: 'The name of the configuration set that you want to use to send the message.',
      }),
    ),
    Content: t.Optional(
      t.Object(
        {
          CallInstructionsMessage: t.Optional(CallInstructionsMessageTypeSchema),
          PlainTextMessage: t.Optional(PlainTextMessageTypeSchema),
          SSMLMessage: t.Optional(SSMLMessageTypeSchema),
        },
        {
          description:
            'An object that contains a voice message and information about the recipient that you want to send it to.',
        },
      ),
    ),
    DestinationPhoneNumber: t.Optional(
      t.String({ description: 'The phone number that you want to send the voice message to.' }),
    ),
    OriginationPhoneNumber: t.Optional(
      t.String({
        description:
          "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
      }),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
