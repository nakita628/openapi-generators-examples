import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  IntegrationLogsRequestCreateSchema,
  IntegrationMetadataCreateSchema,
  IntegrationMetadataUpdateSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/commerce', tbValidator('json', IntegrationMetadataCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/commerce/:external_business_id',
    tbValidator('param', Type.Object({ external_business_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/commerce/:external_business_id',
    tbValidator('param', Type.Object({ external_business_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/commerce/:external_business_id',
    tbValidator('param', Type.Object({ external_business_id: Type.String() })),
    tbValidator('json', IntegrationMetadataUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/logs', tbValidator('json', IntegrationLogsRequestCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/:id',
    tbValidator('param', Type.Object({ id: PinterestLibIntegerFormatTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
