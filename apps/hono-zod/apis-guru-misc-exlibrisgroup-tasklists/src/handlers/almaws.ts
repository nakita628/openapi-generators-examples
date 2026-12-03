import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const almawsHandler = new Hono()
  .get(
    '/almaws/v1/task-lists/printouts',
    sValidator(
      'query',
      z.object({
        letter: z.string().default('ALL').exactOptional(),
        status: z.string().default('ALL').exactOptional(),
        printer_id: z.string().default('ALL').exactOptional(),
        printout_id: z.string().default('ALL').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts',
    sValidator(
      'query',
      z.object({
        letter: z.string().default('ALL').exactOptional(),
        status: z.string().default('ALL').exactOptional(),
        printer_id: z.string().default('ALL').exactOptional(),
        printout_id: z.string().default('ALL').exactOptional(),
        op: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/printouts/:printout_id',
    sValidator('param', z.object({ printout_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts/:printout_id',
    sValidator('param', z.object({ printout_id: z.string() })),
    sValidator('query', z.object({ op: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/requested-resources',
    sValidator(
      'query',
      z.object({
        library: z.string(),
        circ_desk: z.string(),
        location: z.string().default('').exactOptional(),
        order_by: z.string().default('call_number').exactOptional(),
        direction: z.string().default('asc').exactOptional(),
        pickup_inst: z.string().default('').exactOptional(),
        reported: z.string().default('').exactOptional(),
        printed: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/requested-resources',
    sValidator(
      'query',
      z.object({
        library: z.string().default('').exactOptional(),
        circ_desk: z.string().default('').exactOptional(),
        op: z.string().default('').exactOptional(),
        location: z.string().default('').exactOptional(),
        pickup_inst: z.string().default('').exactOptional(),
        reported: z.string().default('').exactOptional(),
        printed: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/rs/lending-requests',
    sValidator(
      'query',
      z.object({
        library: z.string().default('').exactOptional(),
        status: z.string().default('').exactOptional(),
        printed: z.string().default('').exactOptional(),
        reported: z.string().default('').exactOptional(),
        partner: z.string().default('').exactOptional(),
        requested_format: z.string().default('').exactOptional(),
        supplied_format: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/rs/lending-requests',
    sValidator(
      'query',
      z.object({
        library: z.string().default('').exactOptional(),
        op: z.string().default('').exactOptional(),
        status: z.string().default('').exactOptional(),
        printed: z.string().default('').exactOptional(),
        reported: z.string().default('').exactOptional(),
        partner: z.string().default('').exactOptional(),
        requested_format: z.string().default('').exactOptional(),
        supplied_format: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
  .post('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
