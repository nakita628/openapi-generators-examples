import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateCallControlApplicationRequestSchema,
  UpdateCallControlApplicationRequestSchema,
} from '../components'

export const callControlApplicationsHandler = new Hono()
  .get(
    '/call_control_applications',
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
        'filter[application_name][contains]': v.optional(v.string(), 'null'),
        'filter[outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/call_control_applications',
    sValidator('json', CreateCallControlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call_control_applications/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/call_control_applications/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/call_control_applications/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    sValidator('json', UpdateCallControlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
