import { t, type UnwrapSchema } from 'elysia'
import {
  MediaConcurrencySchema,
  RoutingProfileQueueConfigSchema,
  RoutingProfileQueueReferenceSchema,
  TagValueSchema,
} from '../../components/schemas'

export const RoutingProfilesModel = {
  AssociateRoutingProfileQueuesParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RoutingProfileId: t.String(),
  }),
  AssociateRoutingProfileQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateRoutingProfileQueuesBody: t.Object({
    QueueConfigs: t.Array(RoutingProfileQueueConfigSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The queues to associate with this routing profile.',
    }),
  }),
  CreateRoutingProfileParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  CreateRoutingProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRoutingProfileBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 127,
      description: 'The name of the routing profile. Must not be more than 127 characters.',
    }),
    Description: t.String({
      minLength: 1,
      maxLength: 250,
      description: 'Description of the routing profile. Must not be more than 250 characters.',
    }),
    DefaultOutboundQueueId: t.String({
      description: 'The default outbound queue for the routing profile.',
    }),
    QueueConfigs: t.Optional(
      t.Array(RoutingProfileQueueConfigSchema, {
        minItems: 1,
        maxItems: 10,
        description:
          '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
      }),
    ),
    MediaConcurrencies: t.Array(MediaConcurrencySchema, {
      description:
        'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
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
  DescribeRoutingProfileParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RoutingProfileId: t.String(),
  }),
  DescribeRoutingProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateRoutingProfileQueuesParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RoutingProfileId: t.String(),
  }),
  DisassociateRoutingProfileQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateRoutingProfileQueuesBody: t.Object({
    QueueReferences: t.Array(RoutingProfileQueueReferenceSchema, {
      description: 'The queues to disassociate from this routing profile.',
    }),
  }),
  ListRoutingProfileQueuesParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RoutingProfileId: t.String(),
  }),
  ListRoutingProfileQueuesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRoutingProfileQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoutingProfileQueuesParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RoutingProfileId: t.String(),
  }),
  UpdateRoutingProfileQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoutingProfileQueuesBody: t.Object({
    QueueConfigs: t.Array(RoutingProfileQueueConfigSchema, {
      minItems: 1,
      maxItems: 10,
      description:
        'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
    }),
  }),
  UpdateRoutingProfileConcurrencyParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RoutingProfileId: t.String(),
  }),
  UpdateRoutingProfileConcurrencyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoutingProfileConcurrencyBody: t.Object({
    MediaConcurrencies: t.Array(MediaConcurrencySchema, {
      description: 'The channels that agents can handle in the Contact Control Panel (CCP).',
    }),
  }),
  UpdateRoutingProfileDefaultOutboundQueueParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RoutingProfileId: t.String(),
  }),
  UpdateRoutingProfileDefaultOutboundQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoutingProfileDefaultOutboundQueueBody: t.Object({
    DefaultOutboundQueueId: t.String({
      description: 'The identifier for the default outbound queue.',
    }),
  }),
  UpdateRoutingProfileNameParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RoutingProfileId: t.String(),
  }),
  UpdateRoutingProfileNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoutingProfileNameBody: t.Object({
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 127,
        description: 'The name of the routing profile. Must not be more than 127 characters.',
      }),
    ),
    Description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 250,
        description:
          'The description of the routing profile. Must not be more than 250 characters.',
      }),
    ),
  }),
} as const

export type RoutingProfilesModel = {
  [k in keyof typeof RoutingProfilesModel]: UnwrapSchema<(typeof RoutingProfilesModel)[k]>
}
