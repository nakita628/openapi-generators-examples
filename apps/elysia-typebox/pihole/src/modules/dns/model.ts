import { t, type UnwrapSchema } from 'elysia'

export const DnsModel = {
  get_blockingResponse200: t.Intersect([
    t.Object({
      blocking: t.Optional(
        t.UnionEnum(['enabled', 'disabled', 'failed', 'unknown'], {
          example: 'enabled',
          description: 'Blocking status',
          default: undefined,
        }),
      ),
    }),
    t.Unknown(),
    t.Unknown(),
  ]),
  set_blockingBody: t.Intersect([
    t.Object({
      blocking: t.Optional(
        t.Boolean({ example: true, description: 'Blocking status', default: true }),
      ),
    }),
    t.Object({
      timer: t.Optional(
        t.Union([
          t.Number({
            example: 15,
            description: 'Remaining seconds until blocking mode is automatically changed',
          }),
          t.Null(),
        ]),
      ),
    }),
  ]),
  set_blockingResponse200: t.Intersect([t.Unknown(), t.Unknown(), t.Unknown()]),
  set_blockingResponse400: t.Intersect([
    t.Union([
      t.Object(
        {
          error: t.Optional(
            t.Object({
              key: t.Optional(
                t.String({ example: 'bad_request', description: 'Machine-readable error type' }),
              ),
              message: t.Optional(
                t.String({
                  example: 'Invalid request body data (no valid JSON)',
                  description: 'Human-readable error message',
                }),
              ),
              hint: t.Optional(
                t.Union([
                  t.String({ example: null, description: 'Additional data (if available)' }),
                  t.Null(),
                ]),
              ),
            }),
          ),
        },
        { description: 'No JSON payload found' },
      ),
      t.Object(
        {
          error: t.Optional(
            t.Object({
              key: t.Optional(
                t.String({ example: 'body_error', description: 'Machine-readable error type' }),
              ),
              message: t.Optional(
                t.String({
                  example: 'No \\"blocking\\" boolean in body data',
                  description: 'Human-readable error message',
                }),
              ),
              hint: t.Optional(
                t.Union([
                  t.String({ example: null, description: 'Additional data (if available)' }),
                  t.Null(),
                ]),
              ),
            }),
          ),
        },
        { description: 'Item to be modified is missing' },
      ),
    ]),
    t.Unknown(),
  ]),
  set_blockingResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type DnsModel = { [k in keyof typeof DnsModel]: UnwrapSchema<(typeof DnsModel)[k]> }
