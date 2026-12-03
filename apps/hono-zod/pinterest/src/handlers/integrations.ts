import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IntegrationLogsRequestCreateSchema,
  IntegrationMetadataCreateSchema,
  IntegrationMetadataUpdateSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/commerce', sValidator('json', IntegrationMetadataCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/commerce/:external_business_id',
    sValidator('param', z.object({ external_business_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/commerce/:external_business_id',
    sValidator('param', z.object({ external_business_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/commerce/:external_business_id',
    sValidator('param', z.object({ external_business_id: z.string() })),
    sValidator('json', IntegrationMetadataUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/logs', sValidator('json', IntegrationLogsRequestCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/:id',
    sValidator('param', z.object({ id: PinterestLibIntegerFormatTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
