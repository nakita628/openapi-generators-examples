import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SeverityEnumSchema } from '../components'

export const reviewHandler = new Hono()
  .get(
    '/review',
    tbValidator(
      'query',
      Type.Object({
        cameras: Type.Optional(Type.String({ default: 'all' })),
        labels: Type.Optional(Type.String({ default: 'all' })),
        zones: Type.Optional(Type.String({ default: 'all' })),
        reviewed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        severity: Type.Optional(SeverityEnumSchema),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/summary',
    tbValidator(
      'query',
      Type.Object({
        cameras: Type.Optional(Type.String({ default: 'all' })),
        labels: Type.Optional(Type.String({ default: 'all' })),
        zones: Type.Optional(Type.String({ default: 'all' })),
        timezone: Type.Optional(Type.String({ default: 'UTC' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/activity/motion',
    tbValidator(
      'query',
      Type.Object({
        cameras: Type.Optional(Type.String({ default: 'all' })),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scale: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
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
  .get(
    '/review/event/:event_id',
    tbValidator('param', Type.Object({ event_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:review_id',
    tbValidator('param', Type.Object({ review_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/review/:review_id/regenerate_description',
    tbValidator('param', Type.Object({ review_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:review_id/viewed',
    tbValidator('param', Type.Object({ review_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/review/summarize/start/:start_ts/end/:end_ts',
    tbValidator(
      'param',
      Type.Object({
        start_ts: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_ts: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:review_id/clip.mp4',
    tbValidator('param', Type.Object({ review_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        padding: Type.Optional(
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
  .get(
    '/review/:event_id/preview',
    tbValidator('param', Type.Object({ event_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('gif'), Type.Literal('mp4')], { default: 'gif' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
