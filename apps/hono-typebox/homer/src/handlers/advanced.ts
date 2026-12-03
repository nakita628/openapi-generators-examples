import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { GlobalSettingUpsertSchema } from '../components'

export const advancedHandler = new Hono()
  .get(
    '/advanced',
    tbValidator(
      'query',
      Type.Object({
        'page[limit]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[category]': Type.Optional(Type.String()),
        'filter[param]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/advanced', tbValidator('json', GlobalSettingUpsertSchema), (c) => { throw new Error('Not implemented') })
  .get('/advanced/:guid', tbValidator('param', Type.Object({ guid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/advanced/:guid',
    tbValidator('param', Type.Object({ guid: Type.String() })),
    tbValidator('json', GlobalSettingUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/advanced/:guid', tbValidator('param', Type.Object({ guid: Type.String() })), (c) => { throw new Error('Not implemented') })
