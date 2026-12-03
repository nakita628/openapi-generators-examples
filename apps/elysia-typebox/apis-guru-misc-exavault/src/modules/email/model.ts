import { t, type UnwrapSchema } from 'elysia'

export const EmailModel = {
  sendReferralEmailHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  sendReferralEmailBody: t.Object(
    {
      emails: t.Array(t.String({ format: 'email' })),
      message: t.String({
        example:
          'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
      }),
    },
    { title: 'SendReferralEmailRequestBody' },
  ),
  sendWelcomeEmailParams: t.Object({ username: t.String() }),
  sendWelcomeEmailHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
} as const

export type EmailModel = { [k in keyof typeof EmailModel]: UnwrapSchema<(typeof EmailModel)[k]> }
