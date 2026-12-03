import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/commerce', sValidator('json', IntegrationMetadataCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/commerce/:external_business_id',
    sValidator('param', type({ external_business_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/commerce/:external_business_id',
    sValidator('param', type({ external_business_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/commerce/:external_business_id',
    sValidator('param', type({ external_business_id: 'string' })),
    sValidator('json', IntegrationMetadataUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/logs', sValidator('json', IntegrationLogsRequestCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/:id',
    sValidator('param', type({ id: PinterestLibIntegerFormatTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
