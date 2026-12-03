import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateOutboundVoiceProfileRequestSchema,
  UpdateOutboundVoiceProfileRequestSchema,
} from '../components'

export const outboundVoiceProfilesHandler = new Hono()
  .get(
    '/outbound_voice_profiles',
    sValidator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[name][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['office-profile'] })),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            '-created_at',
          ),
          v.metadata({ examples: ['name'] }),
        ),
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
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outbound_voice_profiles/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outbound_voice_profiles/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    sValidator('json', UpdateOutboundVoiceProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
