import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  postAuthOauthTokenBody: t.Object({
    client_id: t.String({ description: "Your app's client_id. Get from API dashboard." }),
    client_secret: t.String({ description: "Your app's client_secret. Get from API dashboard." }),
    grant_type: t.String({ description: 'Grant Type.', default: 'client_credentials' }),
    scope: t.String({
      description: 'The resources that you would like to access.',
      default: 'verse chapter',
    }),
  }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
