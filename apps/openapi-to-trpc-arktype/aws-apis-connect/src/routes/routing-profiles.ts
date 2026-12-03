import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateRoutingProfileResponseSchema,
  DescribeRoutingProfileResponseSchema,
  ListRoutingProfileQueuesResponseSchema,
  MediaConcurrencySchema,
  RoutingProfileQueueConfigSchema,
  RoutingProfileQueueReferenceSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const routingProfilesRouter = t.router({
  postRoutingProfilesInstanceIdRoutingProfileIdAssociateQueues: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RoutingProfileId: 'string',
        QueueConfigs: type(type(RoutingProfileQueueConfigSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The queues to associate with this routing profile.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRoutingProfilesInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the routing profile. Must not be more than 127 characters.'),
        Description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Description of the routing profile. Must not be more than 250 characters.'),
        DefaultOutboundQueueId: type('string').describe(
          'The default outbound queue for the routing profile.',
        ),
        'QueueConfigs?': type(type(RoutingProfileQueueConfigSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
          ),
        MediaConcurrencies: type(MediaConcurrencySchema)
          .array()
          .describe(
            'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      }),
    )
    .output(CreateRoutingProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingProfilesInstanceIdRoutingProfileId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RoutingProfileId: 'string',
      }),
    )
    .output(DescribeRoutingProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueues: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RoutingProfileId: 'string',
        QueueReferences: type(RoutingProfileQueueReferenceSchema)
          .array()
          .describe('The queues to disassociate from this routing profile.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingProfilesInstanceIdRoutingProfileIdQueues: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RoutingProfileId: 'string',
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListRoutingProfileQueuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdQueues: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RoutingProfileId: 'string',
        QueueConfigs: type(type(RoutingProfileQueueConfigSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdConcurrency: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RoutingProfileId: 'string',
        MediaConcurrencies: type(MediaConcurrencySchema)
          .array()
          .describe('The channels that agents can handle in the Contact Control Panel (CCP).'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueue: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RoutingProfileId: 'string',
        DefaultOutboundQueueId: type('string').describe(
          'The identifier for the default outbound queue.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdName: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RoutingProfileId: 'string',
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the routing profile. Must not be more than 127 characters.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe(
            'The description of the routing profile. Must not be more than 250 characters.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
