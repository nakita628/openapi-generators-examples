import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const almawsHandler = new Hono()
  .get(
    '/almaws/v1/task-lists/printouts',
    sValidator(
      'query',
      v.object({
        letter: v.optional(v.string(), 'ALL'),
        status: v.optional(v.string(), 'ALL'),
        printer_id: v.optional(v.string(), 'ALL'),
        printout_id: v.optional(v.string(), 'ALL'),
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts',
    sValidator(
      'query',
      v.object({
        letter: v.optional(v.string(), 'ALL'),
        status: v.optional(v.string(), 'ALL'),
        printer_id: v.optional(v.string(), 'ALL'),
        printout_id: v.optional(v.string(), 'ALL'),
        op: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/printouts/:printout_id',
    sValidator('param', v.object({ printout_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts/:printout_id',
    sValidator('param', v.object({ printout_id: v.string() })),
    sValidator('query', v.object({ op: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/requested-resources',
    sValidator(
      'query',
      v.object({
        library: v.string(),
        circ_desk: v.string(),
        location: v.optional(v.string(), ''),
        order_by: v.optional(v.string(), 'call_number'),
        direction: v.optional(v.string(), 'asc'),
        pickup_inst: v.optional(v.string(), ''),
        reported: v.optional(v.string(), ''),
        printed: v.optional(v.string(), ''),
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/requested-resources',
    sValidator(
      'query',
      v.object({
        library: v.optional(v.string(), ''),
        circ_desk: v.optional(v.string(), ''),
        op: v.optional(v.string(), ''),
        location: v.optional(v.string(), ''),
        pickup_inst: v.optional(v.string(), ''),
        reported: v.optional(v.string(), ''),
        printed: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/rs/lending-requests',
    sValidator(
      'query',
      v.object({
        library: v.optional(v.string(), ''),
        status: v.optional(v.string(), ''),
        printed: v.optional(v.string(), ''),
        reported: v.optional(v.string(), ''),
        partner: v.optional(v.string(), ''),
        requested_format: v.optional(v.string(), ''),
        supplied_format: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/rs/lending-requests',
    sValidator(
      'query',
      v.object({
        library: v.optional(v.string(), ''),
        op: v.optional(v.string(), ''),
        status: v.optional(v.string(), ''),
        printed: v.optional(v.string(), ''),
        reported: v.optional(v.string(), ''),
        partner: v.optional(v.string(), ''),
        requested_format: v.optional(v.string(), ''),
        supplied_format: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
  .post('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
