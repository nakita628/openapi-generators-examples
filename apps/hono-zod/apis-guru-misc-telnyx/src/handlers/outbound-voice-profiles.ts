import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateOutboundVoiceProfileRequestSchema,
  UpdateOutboundVoiceProfileRequestSchema,
} from '../components'

export const outboundVoiceProfilesHandler = new Hono()
  .get(
    '/outbound_voice_profiles',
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
        'filter[name][contains]': z
          .string()
          .meta({ examples: ['office-profile'] })
          .exactOptional(),
        sort: z
          .enum([
            'enabled',
            '-enabled',
            'created_at',
            '-created_at',
            'name',
            '-name',
            'service_plan',
            '-service_plan',
            'traffic_type',
            '-traffic_type',
            'usage_payment_method',
            '-usage_payment_method',
          ])
          .default('-created_at')
          .meta({ examples: ['name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outbound_voice_profiles',
    sValidator('json', CreateOutboundVoiceProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outbound_voice_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outbound_voice_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outbound_voice_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    sValidator('json', UpdateOutboundVoiceProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
