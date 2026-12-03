import { t, type UnwrapSchema } from 'elysia'

export const UserauthModel = {
  UserAuthResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_deactivated', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'user_deactivated: Your account has been temporary suspended. Please contact your organization admin.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
} as const

export type UserauthModel = {
  [k in keyof typeof UserauthModel]: UnwrapSchema<(typeof UserauthModel)[k]>
}
