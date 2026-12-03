import { t, type UnwrapSchema } from 'elysia'
import {
  PhoneNumberQuickConnectConfigSchema,
  QueueQuickConnectConfigSchema,
  QuickConnectTypeSchema,
  TagValueSchema,
  UserQuickConnectConfigSchema,
} from '../../components/schemas'

export const QuickConnectsModel = {
  ListQuickConnectsParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListQuickConnectsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    QuickConnectTypes: t.Optional(
      t.Array(t.UnionEnum(['USER', 'QUEUE', 'PHONE_NUMBER'], { default: undefined }), {
        maxItems: 3,
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListQuickConnectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateQuickConnectParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  CreateQuickConnectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateQuickConnectBody: t.Object({
    Name: t.String({ minLength: 1, maxLength: 127, description: 'The name of the quick connect.' }),
    Description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 250,
        description: 'The description of the quick connect.',
      }),
    ),
    QuickConnectConfig: t.Object(
      {
        QuickConnectType: t.Optional(t.Intersect([QuickConnectTypeSchema, t.Unknown()])),
        UserConfig: t.Optional(t.Intersect([UserQuickConnectConfigSchema, t.Unknown()])),
        QueueConfig: t.Optional(t.Intersect([QueueQuickConnectConfigSchema, t.Unknown()])),
        PhoneConfig: t.Optional(t.Intersect([PhoneNumberQuickConnectConfigSchema, t.Unknown()])),
      },
      { description: 'Contains configuration settings for a quick connect.' },
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
  }),
  DescribeQuickConnectParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QuickConnectId: t.String(),
  }),
  DescribeQuickConnectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteQuickConnectParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QuickConnectId: t.String(),
  }),
  DeleteQuickConnectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQuickConnectConfigParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QuickConnectId: t.String(),
  }),
  UpdateQuickConnectConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQuickConnectConfigBody: t.Object({
    QuickConnectConfig: t.Object(
      {
        QuickConnectType: t.Optional(t.Intersect([QuickConnectTypeSchema, t.Unknown()])),
        UserConfig: t.Optional(t.Intersect([UserQuickConnectConfigSchema, t.Unknown()])),
        QueueConfig: t.Optional(t.Intersect([QueueQuickConnectConfigSchema, t.Unknown()])),
        PhoneConfig: t.Optional(t.Intersect([PhoneNumberQuickConnectConfigSchema, t.Unknown()])),
      },
      { description: 'Contains configuration settings for a quick connect.' },
    ),
  }),
  UpdateQuickConnectNameParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QuickConnectId: t.String(),
  }),
  UpdateQuickConnectNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQuickConnectNameBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 127, description: 'The name of the quick connect.' }),
    ),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 250,
        description: 'The description of the quick connect.',
      }),
    ),
  }),
} as const

export type QuickConnectsModel = {
  [k in keyof typeof QuickConnectsModel]: UnwrapSchema<(typeof QuickConnectsModel)[k]>
}
