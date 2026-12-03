import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const ContactFlowModulesModel = {
  CreateContactFlowModuleParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  CreateContactFlowModuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateContactFlowModuleBody: t.Object({
    Name: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 127,
      description: 'The name of the flow module.',
    }),
    Description: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 0,
        maxLength: 500,
        description: 'The description of the flow module. ',
      }),
    ),
    Content: t.String({
      minLength: 1,
      maxLength: 256000,
      description: 'The content of the flow module.',
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
  }),
  DescribeContactFlowModuleParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactFlowModuleId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  DescribeContactFlowModuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteContactFlowModuleParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactFlowModuleId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  DeleteContactFlowModuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactFlowModuleContentParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactFlowModuleId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  UpdateContactFlowModuleContentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactFlowModuleContentBody: t.Object({
    Content: t.String({
      minLength: 1,
      maxLength: 256000,
      description: 'The content of the flow module.',
    }),
  }),
  UpdateContactFlowModuleMetadataParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactFlowModuleId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  UpdateContactFlowModuleMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactFlowModuleMetadataBody: t.Object({
    Name: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 127,
        description: 'The name of the flow module.',
      }),
    ),
    Description: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 0,
        maxLength: 500,
        description: 'The description of the flow module.',
      }),
    ),
    State: t.Optional(
      t.UnionEnum(['ACTIVE', 'ARCHIVED'], {
        description: 'The state of flow module.',
        default: undefined,
      }),
    ),
  }),
} as const

export type ContactFlowModulesModel = {
  [k in keyof typeof ContactFlowModulesModel]: UnwrapSchema<(typeof ContactFlowModulesModel)[k]>
}
