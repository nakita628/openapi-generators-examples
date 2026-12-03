import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pastMeetingsHandler = new Hono()
  .get(
    '/past_meetings/:meetingId/files',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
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
    '/past_meetings/:meetingId/instances',
    tbValidator(
      'param',
      Type.Object({
        meetingId: Codec(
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
    '/past_meetings/:meetingId/polls',
    tbValidator('param', Type.Object({ meetingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_meetings/:meetingUUID',
    tbValidator('param', Type.Object({ meetingUUID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_meetings/:meetingUUID/participants',
    tbValidator('param', Type.Object({ meetingUUID: Type.String() })),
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
