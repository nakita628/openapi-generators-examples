import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  QuickConnectIdSchema,
  TagValueSchema,
  OutboundCallerIdNameSchema,
  PhoneNumberIdSchema,
  ContactFlowIdSchema,
} from '../components'

export const queuesHandler = new Hono()
  .post(
    '/queues/:InstanceId/:QueueId/associate-quick-connects',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() })),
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
        QuickConnectIds: z
          .array(QuickConnectIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The quick connects to associate with this queue.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:InstanceId',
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
        Name: z.string().min(1).max(127).meta({ description: 'The name of the queue.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the queue.' })
          .exactOptional(),
        OutboundCallerConfig: z
          .object({
            OutboundCallerIdName: z
              .intersection(
                OutboundCallerIdNameSchema,
                z.any().meta({ description: 'The caller ID name.' }),
              )
              .exactOptional(),
            OutboundCallerIdNumberId: z
              .intersection(
                PhoneNumberIdSchema,
                z.any().meta({ description: 'The caller ID number.' }),
              )
              .exactOptional(),
            OutboundFlowId: z
              .intersection(
                ContactFlowIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The outbound whisper flow to be used during an outbound call.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' })
          .exactOptional(),
        HoursOfOperationId: z
          .string()
          .meta({ description: 'The identifier for the hours of operation.' }),
        MaxContacts: z
          .int()
          .min(0)
          .meta({
            description:
              'The maximum number of contacts that can be in the queue before it is considered full.',
          })
          .exactOptional(),
        QuickConnectIds: z
          .array(QuickConnectIdSchema)
          .min(1)
          .max(50)
          .meta({
            description: 'The quick connects available to agents who are working the queue.',
          })
          .exactOptional(),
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
    '/queues/:InstanceId/:QueueId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() })),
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
    '/queues/:InstanceId/:QueueId/disassociate-quick-connects',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() })),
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
        QuickConnectIds: z
          .array(QuickConnectIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The quick connects to disassociate from the queue.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:InstanceId/:QueueId/quick-connects',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() })),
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
    '/queues/:InstanceId/:QueueId/hours-of-operation',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() })),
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
        HoursOfOperationId: z
          .string()
          .meta({ description: 'The identifier for the hours of operation.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:InstanceId/:QueueId/max-contacts',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() })),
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
        MaxContacts: z
          .int()
          .min(0)
          .meta({
            description:
              'The maximum number of contacts that can be in the queue before it is considered full.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:InstanceId/:QueueId/name',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() })),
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
          .meta({ description: 'The name of the queue.' })
          .exactOptional(),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the queue.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:InstanceId/:QueueId/outbound-caller-config',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() })),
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
        OutboundCallerConfig: z
          .object({
            OutboundCallerIdName: z
              .intersection(
                OutboundCallerIdNameSchema,
                z.any().meta({ description: 'The caller ID name.' }),
              )
              .exactOptional(),
            OutboundCallerIdNumberId: z
              .intersection(
                PhoneNumberIdSchema,
                z.any().meta({ description: 'The caller ID number.' }),
              )
              .exactOptional(),
            OutboundFlowId: z
              .intersection(
                ContactFlowIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The outbound whisper flow to be used during an outbound call.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:InstanceId/:QueueId/status',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() })),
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
        Status: z.enum(['ENABLED', 'DISABLED']).meta({ description: 'The status of the queue.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
