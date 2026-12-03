import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        extension_id: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/configurations',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.optional(v.string()),
        extension_id: v.string(),
        segment: v.picklist(['broadcaster', 'developer', 'global']),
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
    sValidator('query', v.object({ broadcaster_id: v.string() })),
    sValidator('json', SetExtensionRequiredConfigurationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/extensions/pubsub', sValidator('json', SendExtensionPubSubMessageBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extensions/live',
    sValidator(
      'query',
      v.object({
        extension_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/extensions/jwt/secrets', (c) => { throw new Error('Not implemented') })
  .post(
    '/extensions/jwt/secrets',
    sValidator(
      'query',
      v.object({
        extension_id: v.string(),
        delay: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions/chat',
    sValidator('query', v.object({ broadcaster_id: v.string() })),
    sValidator('json', SendExtensionChatMessageBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions',
    sValidator(
      'query',
      v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/released',
    sValidator(
      'query',
      v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
