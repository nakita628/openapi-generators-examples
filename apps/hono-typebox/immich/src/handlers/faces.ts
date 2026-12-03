import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AssetFaceCreateDtoSchema, AssetFaceDeleteDtoSchema, FaceDtoSchema } from '../components'

export const facesHandler = new Hono()
  .get(
    '/faces',
    tbValidator(
      'query',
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
  .post('/faces', tbValidator('json', AssetFaceCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/faces/:id',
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
    tbValidator('json', FaceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/faces/:id',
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
    tbValidator('json', AssetFaceDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
