import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateTexmlApplicationRequestSchema,
  UpdateTexmlApplicationRequestSchema,
} from '../components'

export const texmlApplicationsHandler = new Hono()
  .get(
    '/texml_applications',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[friendly_name][contains]': z.string().default('null').exactOptional(),
        'filter[outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/texml_applications', sValidator('json', CreateTexmlApplicationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/texml_applications/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/texml_applications/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/texml_applications/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    sValidator('json', UpdateTexmlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
