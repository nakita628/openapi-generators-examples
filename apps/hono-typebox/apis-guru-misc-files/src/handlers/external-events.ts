import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const externalEventsHandler = new Hono()
  .get(
    '/external_events',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        sort_by: Type.Optional(Type.Object({})),
        filter: Type.Optional(Type.Object({})),
        filter_gt: Type.Optional(Type.Object({})),
        filter_gteq: Type.Optional(Type.Object({})),
        filter_like: Type.Optional(Type.Object({})),
        filter_lt: Type.Optional(Type.Object({})),
        filter_lteq: Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/external_events',
    tbValidator(
      'form',
      Type.Object({
        body: Type.String({ description: 'Event body', examples: ['example'] }),
        status: Type.Union(
          [
            Type.Literal('success'),
            Type.Literal('failure'),
            Type.Literal('partial_failure'),
            Type.Literal('in_progress'),
            Type.Literal('skipped'),
          ],
          { description: 'Status of event.', examples: ['example'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/external_events/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
