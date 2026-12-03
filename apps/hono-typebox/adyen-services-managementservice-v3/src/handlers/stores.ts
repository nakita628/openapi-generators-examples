import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  LogoSchema,
  StoreCreationWithMerchantCodeRequestSchema,
  TerminalSettingsSchema,
  UpdateStoreRequestSchema,
} from '../components'

export const storesHandler = new Hono()
  .get(
    '/stores',
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reference: Type.Optional(Type.String()),
        merchantId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stores', tbValidator('json', StoreCreationWithMerchantCodeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/stores/:storeId', tbValidator('param', Type.Object({ storeId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/stores/:storeId',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalLogos',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('query', Type.Object({ model: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalLogos',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('query', Type.Object({ model: Type.String() })),
    tbValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalSettings',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalSettings',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/unapply',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/:id/apply',
    tbValidator('param', Type.Object({ storeId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
