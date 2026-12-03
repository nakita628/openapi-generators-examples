import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssetFaceCreateDtoSchema, AssetFaceDeleteDtoSchema, FaceDtoSchema } from '../components'

export const facesHandler = new Hono()
  .get(
    '/faces',
    sValidator(
      'query',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/faces', sValidator('json', AssetFaceCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/faces/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', FaceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/faces/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', AssetFaceDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
