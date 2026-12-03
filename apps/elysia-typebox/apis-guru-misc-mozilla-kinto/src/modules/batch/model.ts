import { t, type UnwrapSchema } from 'elysia'

export const BatchModel = {
  batchBody: t.Object(
    {
      defaults: t.Optional(
        t.Object(
          {
            body: t.Optional(t.Record(t.String(), t.Unknown(), { title: 'Body' })),
            headers: t.Optional(t.Record(t.String(), t.Unknown(), { title: 'Headers' })),
            method: t.Optional(
              t.UnionEnum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH'], {
                title: 'Method',
                default: undefined,
              }),
            ),
            path: t.Optional(t.String({ pattern: '^/', title: 'Path' })),
          },
          { title: 'Defaults' },
        ),
      ),
      requests: t.Array(
        t.Object({
          body: t.Optional(t.Record(t.String(), t.Unknown(), { title: 'Body' })),
          headers: t.Optional(t.Record(t.String(), t.Unknown(), { title: 'Headers' })),
          method: t.Optional(
            t.UnionEnum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH'], {
              title: 'Method',
              default: undefined,
            }),
          ),
          path: t.String({ pattern: '^/', title: 'Path' }),
        }),
        { title: 'Requests' },
      ),
    },
    { title: 'BatchPayloadSchema' },
  ),
  batchResponse200: t.Object(
    {
      responses: t.Array(
        t.Object({
          body: t.Optional(t.Record(t.String(), t.Unknown(), { title: 'Body' })),
          headers: t.Optional(t.Record(t.String(), t.Unknown(), { title: 'Headers' })),
          path: t.String({ title: 'Path' }),
          status: t.Integer({ maximum: 9007199254740991, title: 'Status' }),
        }),
        { title: 'Responses' },
      ),
    },
    { title: 'BatchResponseBodySchema' },
  ),
  batchResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  batchResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
} as const

export type BatchModel = { [k in keyof typeof BatchModel]: UnwrapSchema<(typeof BatchModel)[k]> }
