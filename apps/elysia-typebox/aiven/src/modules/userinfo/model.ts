import { t, type UnwrapSchema } from 'elysia'

export const UserinfoModel = {
  UserInfoGetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
} as const

export type UserinfoModel = {
  [k in keyof typeof UserinfoModel]: UnwrapSchema<(typeof UserinfoModel)[k]>
}
