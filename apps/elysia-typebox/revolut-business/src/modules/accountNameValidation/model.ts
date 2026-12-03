import { t, type UnwrapSchema } from 'elysia'

export const AccountNameValidationModel = {
  validateAccountNameHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  validateAccountNameResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'The error code.' }),
    message: t.String({ description: 'The description of the error.' }),
  }),
  validateAccountNameResponse401: t.Object({
    message: t.String({ description: 'The description of the error.' }),
    status: t.Optional(t.String({ description: 'The HTTP error code.' })),
  }),
} as const

export type AccountNameValidationModel = {
  [k in keyof typeof AccountNameValidationModel]: UnwrapSchema<
    (typeof AccountNameValidationModel)[k]
  >
}
