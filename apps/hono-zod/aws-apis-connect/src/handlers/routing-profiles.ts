import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  RoutingProfileQueueConfigSchema,
  TagValueSchema,
  MediaConcurrencySchema,
  RoutingProfileQueueReferenceSchema,
} from '../components'

export const routingProfilesHandler = new Hono()
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/associate-queues',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        QueueConfigs: z
          .array(RoutingProfileQueueConfigSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The queues to associate with this routing profile.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/routing-profiles/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({
            description: 'The name of the routing profile. Must not be more than 127 characters.',
          }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({
            description:
              'Description of the routing profile. Must not be more than 250 characters.',
          }),
        DefaultOutboundQueueId: z
          .string()
          .meta({ description: 'The default outbound queue for the routing profile.' }),
        QueueConfigs: z
          .array(RoutingProfileQueueConfigSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
          })
          .exactOptional(),
        MediaConcurrencies: z
          .array(MediaConcurrencySchema)
          .meta({
            description:
              'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/routing-profiles/:InstanceId/:RoutingProfileId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/disassociate-queues',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        QueueReferences: z
          .array(RoutingProfileQueueReferenceSchema)
          .meta({ description: 'The queues to disassociate from this routing profile.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/routing-profiles/:InstanceId/:RoutingProfileId/queues',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/queues',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        QueueConfigs: z
          .array(RoutingProfileQueueConfigSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/concurrency',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        MediaConcurrencies: z
          .array(MediaConcurrencySchema)
          .meta({
            description: 'The channels that agents can handle in the Contact Control Panel (CCP).',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/default-outbound-queue',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DefaultOutboundQueueId: z
          .string()
          .meta({ description: 'The identifier for the default outbound queue.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/name',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({
            description: 'The name of the routing profile. Must not be more than 127 characters.',
          })
          .exactOptional(),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({
            description:
              'The description of the routing profile. Must not be more than 250 characters.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
