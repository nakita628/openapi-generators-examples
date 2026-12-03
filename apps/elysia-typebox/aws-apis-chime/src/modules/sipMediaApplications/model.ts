import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  SensitiveStringSchema,
  SipMediaApplicationEndpointSchema,
} from '../../components/schemas'

export const SipMediaApplicationsModel = {
  ListSipMediaApplicationsQuery: t.Object({
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    'next-token': t.Optional(t.String({ maxLength: 65535 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListSipMediaApplicationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSipMediaApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSipMediaApplicationBody: t.Object({
    AwsRegion: t.String({ description: 'The AWS Region assigned to the SIP media application.' }),
    Name: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The SIP media application name.',
    }),
    Endpoints: t.Array(SipMediaApplicationEndpointSchema, {
      minItems: 1,
      maxItems: 1,
      description:
        'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
    }),
  }),
  CreateSipMediaApplicationCallParams: t.Object({
    sipMediaApplicationId: t.String({ pattern: '.*\\S.*' }),
  }),
  CreateSipMediaApplicationCallHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSipMediaApplicationCallBody: t.Object({
    FromPhoneNumber: t.String({
      pattern: '^\\+?[1-9]\\d{1,14}$',
      description:
        'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
    }),
    ToPhoneNumber: t.String({
      pattern: '^\\+?[1-9]\\d{1,14}$',
      description: 'The phone number that the service should call.',
    }),
    SipHeaders: t.Optional(
      t.Record(t.String(), SensitiveStringSchema, {
        minProperties: 0,
        maxProperties: 20,
        description: 'The SIP headers added to an outbound call leg.',
      }),
    ),
  }),
  GetSipMediaApplicationParams: t.Object({
    sipMediaApplicationId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetSipMediaApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSipMediaApplicationParams: t.Object({
    sipMediaApplicationId: t.String({ pattern: '.*\\S.*' }),
  }),
  UpdateSipMediaApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSipMediaApplicationBody: t.Object({
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description: 'The new name for the specified SIP media application.',
      }),
    ),
    Endpoints: t.Optional(
      t.Array(SipMediaApplicationEndpointSchema, {
        minItems: 1,
        maxItems: 1,
        description: 'The new set of endpoints for the specified SIP media application.',
      }),
    ),
  }),
  DeleteSipMediaApplicationParams: t.Object({
    sipMediaApplicationId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteSipMediaApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSipMediaApplicationLoggingConfigurationParams: t.Object({
    sipMediaApplicationId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetSipMediaApplicationLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSipMediaApplicationLoggingConfigurationParams: t.Object({
    sipMediaApplicationId: t.String({ pattern: '.*\\S.*' }),
  }),
  PutSipMediaApplicationLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSipMediaApplicationLoggingConfigurationBody: t.Object({
    SipMediaApplicationLoggingConfiguration: t.Optional(
      t.Object(
        {
          EnableSipMediaApplicationMessageLogs: t.Optional(
            t.Intersect([BooleanSchema, t.Unknown()]),
          ),
        },
        { description: 'Logging configuration of the SIP media application.' },
      ),
    ),
  }),
  UpdateSipMediaApplicationCallParams: t.Object({
    sipMediaApplicationId: t.String({ pattern: '.*\\S.*' }),
    transactionId: t.String({ pattern: '.*\\S.*' }),
  }),
  UpdateSipMediaApplicationCallHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSipMediaApplicationCallBody: t.Object({
    Arguments: t.Record(t.String(), SensitiveStringSchema, {
      minProperties: 0,
      maxProperties: 20,
      description:
        'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
    }),
  }),
} as const

export type SipMediaApplicationsModel = {
  [k in keyof typeof SipMediaApplicationsModel]: UnwrapSchema<(typeof SipMediaApplicationsModel)[k]>
}
