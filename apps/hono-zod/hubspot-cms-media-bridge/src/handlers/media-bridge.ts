import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/batch/archive',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/batch/create',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/batch/read',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchReadInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PropertyGroupCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups/:groupName',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups/:groupName',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/properties/:objectType/groups/:groupName',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PropertyGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/properties/:objectType/:propertyName',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media-bridge/2026-09/:appId/properties/:objectType/:propertyName',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/properties/:objectType/:propertyName',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', MediaBridgePropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/schemas',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/schemas/:objectType',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/schemas/:objectType',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', ObjectTypeDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/schemas/:objectType/associations',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', AssociationDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media-bridge/2026-09/:appId/schemas/:objectType/associations/:associationId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        associationId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/media-bridge/2026-09/:appId/settings',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', MediaBridgeProviderPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/event-visibility',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/settings/event-visibility',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', EventVisibilityChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/object-definitions',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', IntegratorObjectCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/object-definitions/:mediaType',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        mediaType: z
          .enum(['AUDIO', 'DOCUMENT', 'IMAGE', 'OTHER', 'VIDEO'])
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        includeFullDefinition: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/oembed-domains',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        domainPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/oembed-domains',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', IntegratorOEmbedDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media-bridge/2026-09/:appId/settings/oembed-domains',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        domainPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-bridge/2026-09/:appId/settings/oembed-domains/:oEmbedDomainId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        oEmbedDomainId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media-bridge/2026-09/:appId/settings/oembed-domains/:oEmbedDomainId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        oEmbedDomainId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', IntegratorOEmbedDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/register',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', MediaBridgeProviderPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-bridge/2026-09/:appId/settings/video-association-definition',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
