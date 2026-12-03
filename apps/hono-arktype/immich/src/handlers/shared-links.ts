import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AssetIdsDtoSchema,
  SharedLinkCreateDtoSchema,
  SharedLinkEditDtoSchema,
  SharedLinkLoginDtoSchema,
} from '../components'

export const sharedLinksHandler = new Hono()
  .get(
    '/shared-links',
    sValidator(
      'query',
      type({
        'albumId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/shared-links', sValidator('json', SharedLinkCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/shared-links/login',
    sValidator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    sValidator('json', SharedLinkLoginDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shared-links/me',
    sValidator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shared-links/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shared-links/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shared-links/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', SharedLinkEditDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shared-links/:id/assets',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', AssetIdsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shared-links/:id/assets',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', AssetIdsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
