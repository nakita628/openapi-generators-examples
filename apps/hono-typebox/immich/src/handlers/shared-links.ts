import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AssetIdsDtoSchema,
  SharedLinkCreateDtoSchema,
  SharedLinkEditDtoSchema,
  SharedLinkLoginDtoSchema,
} from '../components'

export const sharedLinksHandler = new Hono()
  .get(
    '/shared-links',
    tbValidator(
      'query',
      Type.Object({
        albumId: Type.Optional(
          Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        ),
        id: Type.Optional(
          Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/shared-links', tbValidator('json', SharedLinkCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/shared-links/login',
    tbValidator(
      'query',
      Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
    ),
    tbValidator('json', SharedLinkLoginDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shared-links/me',
    tbValidator(
      'query',
      Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shared-links/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shared-links/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shared-links/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator('json', SharedLinkEditDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shared-links/:id/assets',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator('json', AssetIdsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shared-links/:id/assets',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator('json', AssetIdsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
