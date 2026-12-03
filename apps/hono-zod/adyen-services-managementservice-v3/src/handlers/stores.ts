import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  LogoSchema,
  StoreCreationWithMerchantCodeRequestSchema,
  TerminalSettingsSchema,
  UpdateStoreRequestSchema,
} from '../components'

export const storesHandler = new Hono()
  .get(
    '/stores',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        reference: z.string().exactOptional(),
        merchantId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stores', sValidator('json', StoreCreationWithMerchantCodeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/stores/:storeId', sValidator('param', z.object({ storeId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/stores/:storeId',
    sValidator('param', z.object({ storeId: z.string() })),
    sValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalLogos',
    sValidator('param', z.object({ storeId: z.string() })),
    sValidator('query', z.object({ model: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalLogos',
    sValidator('param', z.object({ storeId: z.string() })),
    sValidator('query', z.object({ model: z.string() })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalSettings',
    sValidator('param', z.object({ storeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalSettings',
    sValidator('param', z.object({ storeId: z.string() })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/unapply',
    sValidator('param', z.object({ storeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/:id/apply',
    sValidator('param', z.object({ storeId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
