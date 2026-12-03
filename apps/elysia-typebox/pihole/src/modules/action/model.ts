import { t, type UnwrapSchema } from 'elysia'

export const ActionModel = {
  action_gravityQuery: t.Object({
    color: t.Optional(t.Boolean({ example: true, default: false })),
  }),
  action_gravityResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  action_gravityResponse409: t.Intersect([
    t.Object(
      {
        error: t.Optional(
          t.Object({
            key: t.Optional(
              t.String({ example: 'gravity_running', description: 'Machine-readable error type' }),
            ),
            message: t.Optional(
              t.String({
                example: 'Gravity is already running',
                description: 'Human-readable error message',
              }),
            ),
            hint: t.Optional(
              t.Union([
                t.String({ example: null, description: 'No additional data available' }),
                t.Null(),
              ]),
            ),
          }),
        ),
      },
      { description: 'Another gravity run is still in progress.\n' },
    ),
    t.Unknown(),
  ]),
  action_restartdnsResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  action_restartdnsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  action_flushlogsResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  action_flushlogsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  action_flusharpResponse200: t.Intersect([
    t.Object({
      status: t.Optional(
        t.String({ example: 'success', description: 'Key indicating the status of the request' }),
      ),
    }),
    t.Unknown(),
  ]),
  action_flusharpResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  action_flusharpResponse403: t.Object(
    {
      error: t.Optional(
        t.Object({
          key: t.Optional(
            t.String({ example: 'forbidden', description: 'Machine-readable error type' }),
          ),
          message: t.Optional(
            t.String({
              example: '<Action name> is not allowed',
              description: 'Human-readable error message',
            }),
          ),
          hint: t.Optional(
            t.Union([
              t.String({
                example: 'Check setting webserver.api.allow_destructive',
                description: 'No additional data available',
              }),
              t.Null(),
            ]),
          ),
        }),
      ),
    },
    { description: 'The request was valid, but the server is refusing the action.\n' },
  ),
  action_flushnetworkResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  action_flushnetworkResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  action_flushnetworkResponse403: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type ActionModel = { [k in keyof typeof ActionModel]: UnwrapSchema<(typeof ActionModel)[k]> }
