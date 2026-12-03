import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SetExtensionConfigurationSegmentBodySchema,
  SetExtensionRequiredConfigurationBodySchema,
  SendExtensionPubSubMessageBodySchema,
  SendExtensionChatMessageBodySchema,
} from '../components'

export const extensionsHandler = new Hono()
  .get(
    '/extensions/transactions',
    sValidator(
      'query',
      z.object({
        extension_id: z.string(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/configurations',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string().exactOptional(),
        extension_id: z.string(),
        segment: z.enum(['broadcaster', 'developer', 'global']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/configurations',
    sValidator('json', SetExtensionConfigurationSegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/required_configuration',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    sValidator('json', SetExtensionRequiredConfigurationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/extensions/pubsub', sValidator('json', SendExtensionPubSubMessageBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extensions/live',
    sValidator(
      'query',
      z.object({
        extension_id: z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/extensions/jwt/secrets', (c) => { throw new Error('Not implemented') })
  .post(
    '/extensions/jwt/secrets',
    sValidator(
      'query',
      z.object({
        extension_id: z.string(),
        delay: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions/chat',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    sValidator('json', SendExtensionChatMessageBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions',
    sValidator(
      'query',
      z.object({ extension_id: z.string(), extension_version: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/released',
    sValidator(
      'query',
      z.object({ extension_id: z.string(), extension_version: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
