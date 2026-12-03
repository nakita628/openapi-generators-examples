import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const organizationsHandler = new Hono().get(
  '/organizations/:orgId/audit-logs',
  tbValidator('param', Type.Object({ orgId: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      startTime: Type.Optional(
        Type.String({ format: 'date-time', examples: ['2023-01-01T00:00:00Z'] }),
      ),
      endTime: Type.Optional(
        Type.String({ format: 'date-time', examples: ['2023-12-31T23:59:59Z'] }),
      ),
      cursor: Type.Optional(Type.String()),
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 1000,
            () => 'must be <= 1000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
