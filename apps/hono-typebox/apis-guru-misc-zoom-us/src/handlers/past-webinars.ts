import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pastWebinarsHandler = new Hono()
  .get(
    '/past_webinars/:WebinarUUID/absentees',
    tbValidator('param', Type.Object({ WebinarUUID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        occurrence_id: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/files',
    tbValidator('param', Type.Object({ webinarId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/instances',
    tbValidator(
      'param',
      Type.Object({
        webinarId: Codec(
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
  .get(
    '/past_webinars/:webinarId/participants',
    tbValidator('param', Type.Object({ webinarId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/polls',
    tbValidator('param', Type.Object({ webinarId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/qa',
    tbValidator('param', Type.Object({ webinarId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
