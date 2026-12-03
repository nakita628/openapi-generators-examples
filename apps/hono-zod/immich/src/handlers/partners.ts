import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PartnerCreateDtoSchema,
  PartnerDirectionSchema,
  PartnerUpdateDtoSchema,
} from '../components'

export const partnersHandler = new Hono()
  .get('/partners', sValidator('query', z.object({ direction: PartnerDirectionSchema })), (c) => { throw new Error('Not implemented') })
  .post('/partners', sValidator('json', PartnerCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/partners/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    sValidator('json', PartnerUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/partners/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
