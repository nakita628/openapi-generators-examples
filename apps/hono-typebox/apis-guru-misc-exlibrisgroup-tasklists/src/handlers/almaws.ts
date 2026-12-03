import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const almawsHandler = new Hono()
  .get(
    '/almaws/v1/task-lists/printouts',
    tbValidator(
      'query',
      Type.Object({
        letter: Type.Optional(Type.String({ default: 'ALL' })),
        status: Type.Optional(Type.String({ default: 'ALL' })),
        printer_id: Type.Optional(Type.String({ default: 'ALL' })),
        printout_id: Type.Optional(Type.String({ default: 'ALL' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts',
    tbValidator(
      'query',
      Type.Object({
        letter: Type.Optional(Type.String({ default: 'ALL' })),
        status: Type.Optional(Type.String({ default: 'ALL' })),
        printer_id: Type.Optional(Type.String({ default: 'ALL' })),
        printout_id: Type.Optional(Type.String({ default: 'ALL' })),
        op: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/printouts/:printout_id',
    tbValidator('param', Type.Object({ printout_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts/:printout_id',
    tbValidator('param', Type.Object({ printout_id: Type.String() })),
    tbValidator('query', Type.Object({ op: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/requested-resources',
    tbValidator(
      'query',
      Type.Object({
        library: Type.String(),
        circ_desk: Type.String(),
        location: Type.Optional(Type.String({ default: '' })),
        order_by: Type.Optional(Type.String({ default: 'call_number' })),
        direction: Type.Optional(Type.String({ default: 'asc' })),
        pickup_inst: Type.Optional(Type.String({ default: '' })),
        reported: Type.Optional(Type.String({ default: '' })),
        printed: Type.Optional(Type.String({ default: '' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/requested-resources',
    tbValidator(
      'query',
      Type.Object({
        library: Type.Optional(Type.String({ default: '' })),
        circ_desk: Type.Optional(Type.String({ default: '' })),
        op: Type.Optional(Type.String({ default: '' })),
        location: Type.Optional(Type.String({ default: '' })),
        pickup_inst: Type.Optional(Type.String({ default: '' })),
        reported: Type.Optional(Type.String({ default: '' })),
        printed: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/rs/lending-requests',
    tbValidator(
      'query',
      Type.Object({
        library: Type.Optional(Type.String({ default: '' })),
        status: Type.Optional(Type.String({ default: '' })),
        printed: Type.Optional(Type.String({ default: '' })),
        reported: Type.Optional(Type.String({ default: '' })),
        partner: Type.Optional(Type.String({ default: '' })),
        requested_format: Type.Optional(Type.String({ default: '' })),
        supplied_format: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/rs/lending-requests',
    tbValidator(
      'query',
      Type.Object({
        library: Type.Optional(Type.String({ default: '' })),
        op: Type.Optional(Type.String({ default: '' })),
        status: Type.Optional(Type.String({ default: '' })),
        printed: Type.Optional(Type.String({ default: '' })),
        reported: Type.Optional(Type.String({ default: '' })),
        partner: Type.Optional(Type.String({ default: '' })),
        requested_format: Type.Optional(Type.String({ default: '' })),
        supplied_format: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
  .post('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
