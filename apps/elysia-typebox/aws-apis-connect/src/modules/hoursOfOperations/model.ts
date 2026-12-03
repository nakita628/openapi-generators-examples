import { t, type UnwrapSchema } from 'elysia'
import { HoursOfOperationConfigSchema, TagValueSchema } from '../../components/schemas'

export const HoursOfOperationsModel = {
  CreateHoursOfOperationParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  CreateHoursOfOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateHoursOfOperationBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 127,
      description: 'The name of the hours of operation.',
    }),
    Description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 250,
        description: 'The description of the hours of operation.',
      }),
    ),
    TimeZone: t.String({ description: 'The time zone of the hours of operation.' }),
    Config: t.Array(HoursOfOperationConfigSchema, {
      minItems: 0,
      maxItems: 100,
      description:
        'Configuration information for the hours of operation: day, start time, and end time.',
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
  }),
  DescribeHoursOfOperationParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    HoursOfOperationId: t.String(),
  }),
  DescribeHoursOfOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateHoursOfOperationParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    HoursOfOperationId: t.String(),
  }),
  UpdateHoursOfOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateHoursOfOperationBody: t.Object({
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 127,
        description: 'The name of the hours of operation.',
      }),
    ),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 250,
        description: 'The description of the hours of operation.',
      }),
    ),
    TimeZone: t.Optional(t.String({ description: 'The time zone of the hours of operation.' })),
    Config: t.Optional(
      t.Array(HoursOfOperationConfigSchema, {
        minItems: 0,
        maxItems: 100,
        description: 'Configuration information of the hours of operation.',
      }),
    ),
  }),
  DeleteHoursOfOperationParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    HoursOfOperationId: t.String(),
  }),
  DeleteHoursOfOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type HoursOfOperationsModel = {
  [k in keyof typeof HoursOfOperationsModel]: UnwrapSchema<(typeof HoursOfOperationsModel)[k]>
}
