import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MonitorCreateRequestSchema, MonitorUpdateRequestSchema } from '../components'

export const monitorHandler = new Hono()
  .get(
    '/monitor',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/monitor', tbValidator('json', MonitorCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/monitor/:monitorId',
    tbValidator('param', Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitor/:monitorId',
    tbValidator('param', Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/monitor/:monitorId',
    tbValidator('param', Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', MonitorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitor/:monitorId/run',
    tbValidator('param', Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId/checks',
    tbValidator('param', Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('queued'),
            Type.Literal('running'),
            Type.Literal('completed'),
            Type.Literal('failed'),
            Type.Literal('partial'),
            Type.Literal('skipped_overlap'),
            Type.Literal('skipped_no_credits'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId/checks/:checkId',
    tbValidator(
      'param',
      Type.Object({
        monitorId: Type.String({ format: 'uuid' }),
        checkId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('same'),
            Type.Literal('new'),
            Type.Literal('changed'),
            Type.Literal('removed'),
            Type.Literal('error'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
