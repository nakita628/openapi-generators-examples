import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  PartnerCreateDtoSchema,
  PartnerDirectionSchema,
  PartnerUpdateDtoSchema,
} from '../components'

export const partnersHandler = new Hono()
  .get(
    '/partners',
    tbValidator('query', Type.Object({ direction: PartnerDirectionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/partners', tbValidator('json', PartnerCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/partners/:id',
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
    tbValidator('json', PartnerUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/partners/:id',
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
