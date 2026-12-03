import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const telephonyHandler = new Hono()
  .get('/telephony/deviceInfos', (c) => { throw new Error('Not implemented') })
  .get('/telephony/telephonyConversationId', (c) => { throw new Error('Not implemented') })
  .get(
    '/telephony/:telephonyConversationId/journal',
    tbValidator(
      'param',
      Type.Object({ telephonyConversationId: Type.String({ maxLength: 2048 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '0',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        numberOfEntries: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        direction: Type.Optional(
          Type.Union([Type.Literal('AFTER'), Type.Literal('BEFORE'), Type.Literal('BOTH')], {
            default: 'AFTER',
          }),
        ),
        journalFilter: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('MISSED'),
              Type.Literal('DIALED'),
              Type.Literal('RECEIVED'),
              Type.Literal('DIVERTED'),
              Type.Literal('VOICEMAILS'),
              Type.Literal('UNHERAD_VOICEMAILS'),
            ],
            { default: 'ALL' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
