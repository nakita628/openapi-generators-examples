import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AttractionSchema,
  AugmentationDataSchema,
  EntitlementSchema,
  EventSchema,
  ExtensionDataSchema,
  VenueSchema,
  VideoSchema,
} from '../components'

export const publishHandler = new Hono()
  .post(
    '/publish/v2/attractions',
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', AttractionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/attractions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/attractions/:id/videos',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/entitlements',
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', EntitlementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events',
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/events/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events/:id/videos',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/extensions',
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', ExtensionDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/venues',
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', VenueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/venues/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    sValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
