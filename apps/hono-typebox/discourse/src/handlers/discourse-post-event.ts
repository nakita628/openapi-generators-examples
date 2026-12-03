import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const discoursePostEventHandler = new Hono()
  .get(
    '/discourse-post-event/events.json',
    tbValidator(
      'query',
      Type.Object({
        include_details: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        include_card: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        category_id: Type.Optional(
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
        include_subcategories: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')]),
        ),
        post_id: Type.Optional(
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
        attending_user: Type.Optional(Type.String()),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('private'), Type.Literal('standalone')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discourse-post-event/events.ics',
    tbValidator(
      'query',
      Type.Object({
        category_id: Type.Optional(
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
        include_subcategories: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')]),
        ),
        attending_user: Type.Optional(Type.String()),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
