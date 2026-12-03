import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', AttractionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/attractions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/attractions/:id/videos',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/entitlements',
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', EntitlementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events',
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/events/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events/:id/videos',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/extensions',
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', ExtensionDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/venues',
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', VenueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/venues/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
    ),
    tbValidator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
