import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AssociationDefinitionEggSchema,
  AttentionSpanEventRequestSchema,
  BatchInputPropertyCreateSchema,
  BatchInputPropertyNameSchema,
  BatchReadInputPropertyNameSchema,
  EventVisibilityChangeSchema,
  IntegratorOEmbedDomainRequestSchema,
  IntegratorObjectCreationRequestSchema,
  MediaBridgePropertyUpdateSchema,
  MediaBridgeProviderPartialSchema,
  MediaPlayedEventRequestSchema,
  MediaPlayedPercentageEventRequestSchema,
  ObjectTypeDefinitionPatchSchema,
  PropertyCreateSchema,
  PropertyGroupCreateSchema,
  PropertyGroupUpdateSchema,
} from '../components'

export const mediaBridgeHandler = new Hono()
  .post(
    '/media-bridge/2026-09/events/attention-span',
    sValidator('json', AttentionSpanEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/events/media-played',
    sValidator('json', MediaPlayedEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/events/media-played-percent',
    sValidator('json', MediaPlayedPercentageEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/batch/archive',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', BatchInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/batch/create',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', BatchInputPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/batch/read',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', BatchReadInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PropertyGroupCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups/:groupName',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups/:groupName',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups/:groupName',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PropertyGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType/:propertyName',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media-bridge/2026-09/:appId/properties/:objectType/:propertyName',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/properties/:objectType/:propertyName',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', MediaBridgePropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/schemas',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/schemas/:objectType',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/schemas/:objectType',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', ObjectTypeDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/schemas/:objectType/associations',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', AssociationDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media-bridge/2026-09/:appId/schemas/:objectType/associations/:associationId',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        associationId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/media-bridge/2026-09/:appId/settings',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', MediaBridgeProviderPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/event-visibility',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/settings/event-visibility',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', EventVisibilityChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/object-definitions',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', IntegratorObjectCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/object-definitions/:mediaType',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        mediaType: v.pipe(
          v.picklist(['AUDIO', 'DOCUMENT', 'IMAGE', 'OTHER', 'VIDEO']),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          includeFullDefinition: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/oembed-domains',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        domainPortalId: v.pipe(
          v.optional(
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
            '-1',
          ),
          v.metadata({ examples: [null], default: -1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/oembed-domains',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', IntegratorOEmbedDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media-bridge/2026-09/:appId/settings/oembed-domains',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        domainPortalId: v.pipe(
          v.optional(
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
            '-1',
          ),
          v.metadata({ examples: [null], default: -1 }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/oembed-domains/:oEmbedDomainId',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        oEmbedDomainId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/settings/oembed-domains/:oEmbedDomainId',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
        oEmbedDomainId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', IntegratorOEmbedDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/register',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', MediaBridgeProviderPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/video-association-definition',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
