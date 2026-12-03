import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  IdReadOnlySchema,
  SpotSetCreateSchema,
  SpotSetUpdateSchema,
  SpotUpdateSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const spotsHandler = new Hono()
  .get(
    '/spots',
    sValidator(
      'query',
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        is_online: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether or not this resource is actively connected to the Brain.'),
            v.metadata({ examples: [true], readOnly: true }),
          ),
        ),
        request_counter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The total number of HTTP requests that this resource has done.'),
            v.metadata({ examples: [73807], readOnly: true }),
          ),
        ),
        serial_number: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
            ),
            v.metadata({ examples: [1337], readOnly: true }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spots/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/spots/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SpotUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spots/:id/sets', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/spots/:id/sets',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SpotSetCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spots/:id/sets/:setId',
    sValidator('param', v.object({ id: v.string(), setId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spots/:id/sets/:setId',
    sValidator('param', v.object({ id: v.string(), setId: v.string() })),
    sValidator('json', SpotSetUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
