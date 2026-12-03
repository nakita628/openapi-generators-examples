import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/commerce', sValidator('json', IntegrationMetadataCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/commerce/:external_business_id',
    sValidator('param', v.object({ external_business_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/commerce/:external_business_id',
    sValidator('param', v.object({ external_business_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/commerce/:external_business_id',
    sValidator('param', v.object({ external_business_id: v.string() })),
    sValidator('json', IntegrationMetadataUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/logs', sValidator('json', IntegrationLogsRequestCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/:id',
    sValidator('param', v.object({ id: PinterestLibIntegerFormatTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
