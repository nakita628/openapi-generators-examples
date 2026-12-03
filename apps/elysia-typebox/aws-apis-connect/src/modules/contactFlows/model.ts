import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const ContactFlowsModel = {
  CreateContactFlowParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  CreateContactFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateContactFlowBody: t.Object({
    Name: t.String({ minLength: 1, description: 'The name of the flow.' }),
    Type: t.UnionEnum(
      [
        'CONTACT_FLOW',
        'CUSTOMER_QUEUE',
        'CUSTOMER_HOLD',
        'CUSTOMER_WHISPER',
        'AGENT_HOLD',
        'AGENT_WHISPER',
        'OUTBOUND_WHISPER',
        'AGENT_TRANSFER',
        'QUEUE_TRANSFER',
      ],
      {
        description:
          'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
        default: undefined,
      },
    ),
    Description: t.Optional(t.String({ description: 'The description of the flow. ' })),
    Content: t.String({ description: 'The content of the flow. ' }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
  }),
  DescribeContactFlowParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactFlowId: t.String({ maxLength: 500 }),
  }),
  DescribeContactFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteContactFlowParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactFlowId: t.String({ maxLength: 500 }),
  }),
  DeleteContactFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactFlowContentParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactFlowId: t.String({ maxLength: 500 }),
  }),
  UpdateContactFlowContentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactFlowContentBody: t.Object({
    Content: t.String({
      description:
        'The JSON string that represents flow\'s content. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example contact flow in Amazon Connect Flow language</a>. ',
    }),
  }),
  UpdateContactFlowMetadataParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactFlowId: t.String({ maxLength: 500 }),
  }),
  UpdateContactFlowMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactFlowMetadataBody: t.Object({
    Name: t.Optional(t.String({ minLength: 1, description: 'The name of the flow.' })),
    Description: t.Optional(t.String({ description: 'The description of the flow.' })),
    ContactFlowState: t.Optional(
      t.UnionEnum(['ACTIVE', 'ARCHIVED'], {
        description: 'The state of flow.',
        default: undefined,
      }),
    ),
  }),
  UpdateContactFlowNameParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactFlowId: t.String({ maxLength: 500 }),
  }),
  UpdateContactFlowNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactFlowNameBody: t.Object({
    Name: t.Optional(t.String({ minLength: 1, description: 'The name of the flow.' })),
    Description: t.Optional(t.String({ description: 'The description of the flow.' })),
  }),
} as const

export type ContactFlowsModel = {
  [k in keyof typeof ContactFlowsModel]: UnwrapSchema<(typeof ContactFlowsModel)[k]>
}
