import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', AttractionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/attractions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/attractions/:id/videos',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/entitlements',
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', EntitlementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events',
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/events/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events/:id/videos',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/extensions',
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', ExtensionDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/venues',
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', VenueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/venues/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'tmps-correlation-id': 'string' })),
    sValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
