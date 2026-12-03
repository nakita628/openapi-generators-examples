import { t, type UnwrapSchema } from 'elysia'
import {
  ContactFlowIdSchema,
  OutboundCallerIdNameSchema,
  PhoneNumberIdSchema,
  QuickConnectIdSchema,
  TagValueSchema,
} from '../../components/schemas'

export const QueuesModel = {
  AssociateQueueQuickConnectsParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QueueId: t.String(),
  }),
  AssociateQueueQuickConnectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateQueueQuickConnectsBody: t.Object({
    QuickConnectIds: t.Array(QuickConnectIdSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'The quick connects to associate with this queue.',
    }),
  }),
  CreateQueueParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  CreateQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateQueueBody: t.Object({
    Name: t.String({ minLength: 1, maxLength: 127, description: 'The name of the queue.' }),
    Description: t.Optional(
      t.String({ minLength: 1, maxLength: 250, description: 'The description of the queue.' }),
    ),
    OutboundCallerConfig: t.Optional(
      t.Object(
        {
          OutboundCallerIdName: t.Optional(t.Intersect([OutboundCallerIdNameSchema, t.Unknown()])),
          OutboundCallerIdNumberId: t.Optional(t.Intersect([PhoneNumberIdSchema, t.Unknown()])),
          OutboundFlowId: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
        },
        { description: 'The outbound caller ID name, number, and outbound whisper flow.' },
      ),
    ),
    HoursOfOperationId: t.String({ description: 'The identifier for the hours of operation.' }),
    MaxContacts: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'The maximum number of contacts that can be in the queue before it is considered full.',
      }),
    ),
    QuickConnectIds: t.Optional(
      t.Array(QuickConnectIdSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'The quick connects available to agents who are working the queue.',
      }),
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
  DescribeQueueParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QueueId: t.String(),
  }),
  DescribeQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateQueueQuickConnectsParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QueueId: t.String(),
  }),
  DisassociateQueueQuickConnectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateQueueQuickConnectsBody: t.Object({
    QuickConnectIds: t.Array(QuickConnectIdSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'The quick connects to disassociate from the queue.',
    }),
  }),
  ListQueueQuickConnectsParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QueueId: t.String(),
  }),
  ListQueueQuickConnectsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListQueueQuickConnectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQueueHoursOfOperationParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QueueId: t.String(),
  }),
  UpdateQueueHoursOfOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQueueHoursOfOperationBody: t.Object({
    HoursOfOperationId: t.String({ description: 'The identifier for the hours of operation.' }),
  }),
  UpdateQueueMaxContactsParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QueueId: t.String(),
  }),
  UpdateQueueMaxContactsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQueueMaxContactsBody: t.Object({
    MaxContacts: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'The maximum number of contacts that can be in the queue before it is considered full.',
      }),
    ),
  }),
  UpdateQueueNameParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QueueId: t.String(),
  }),
  UpdateQueueNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQueueNameBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 127, description: 'The name of the queue.' }),
    ),
    Description: t.Optional(
      t.String({ minLength: 1, maxLength: 250, description: 'The description of the queue.' }),
    ),
  }),
  UpdateQueueOutboundCallerConfigParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QueueId: t.String(),
  }),
  UpdateQueueOutboundCallerConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQueueOutboundCallerConfigBody: t.Object({
    OutboundCallerConfig: t.Object(
      {
        OutboundCallerIdName: t.Optional(t.Intersect([OutboundCallerIdNameSchema, t.Unknown()])),
        OutboundCallerIdNumberId: t.Optional(t.Intersect([PhoneNumberIdSchema, t.Unknown()])),
        OutboundFlowId: t.Optional(t.Intersect([ContactFlowIdSchema, t.Unknown()])),
      },
      { description: 'The outbound caller ID name, number, and outbound whisper flow.' },
    ),
  }),
  UpdateQueueStatusParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    QueueId: t.String(),
  }),
  UpdateQueueStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateQueueStatusBody: t.Object({
    Status: t.UnionEnum(['ENABLED', 'DISABLED'], {
      description: 'The status of the queue.',
      default: undefined,
    }),
  }),
} as const

export type QueuesModel = { [k in keyof typeof QueuesModel]: UnwrapSchema<(typeof QueuesModel)[k]> }
