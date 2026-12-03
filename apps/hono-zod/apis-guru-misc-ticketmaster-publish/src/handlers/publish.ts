import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', AttractionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/attractions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/attractions/:id/videos',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/entitlements',
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', EntitlementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events',
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/events/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events/:id/videos',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/extensions',
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', ExtensionDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/venues',
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', VenueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/venues/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'tmps-correlation-id': z.string().default('') })),
    sValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
