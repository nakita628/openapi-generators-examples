import { t, type UnwrapSchema } from 'elysia'

export const ValidationsModel = {
  POSTValidationsEmailBody: t.Object(
    {
      email: t.String({ description: 'The email address that you want to validate.' }),
      source: t.Optional(
        t.String({ description: 'A one-word classifier for where this validation originated.' }),
      ),
    },
    { example: { email: 'example@example.com', source: 'signup' } },
  ),
  POSTValidationsEmailResponse200: t.Object({
    result: t.Object({
      checks: t.Object(
        {
          additional: t.Object(
            {
              has_known_bounces: t.Boolean({
                description: 'WHether email sent to this address from your account has bounced.',
              }),
              has_suspected_bounces: t.Boolean({
                description: 'Whether our model predicts that the email address might bounce.',
              }),
            },
            { description: 'Additional checks on the email address.' },
          ),
          domain: t.Object(
            {
              has_mx_or_a_record: t.Boolean({
                description: 'Whether the email has appropriate DNS records to deliver a message. ',
              }),
              has_valid_address_syntax: t.Boolean({
                description: 'Whether the email address syntax is valid.',
              }),
              is_suspected_disposable_address: t.Boolean({
                description:
                  'Whether the domain appears to be from a disposable email address service.',
              }),
            },
            { description: 'Checks on the domain portion of the email address.' },
          ),
          local_part: t.Object(
            {
              is_suspected_role_address: t.Boolean({
                description:
                  'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
              }),
            },
            { description: 'Checks on the local part of the email address.' },
          ),
        },
        { description: 'Granular checks for email address validity.' },
      ),
      email: t.String({ format: 'email', description: 'The email being validated' }),
      host: t.String({ format: 'hostname', description: 'The domain of the email address.' }),
      ip_address: t.String({ description: 'The IP address associated with this email.' }),
      local: t.String({ description: 'The local part of the email address.' }),
      score: t.Number({ description: 'A numeric representation of the email validity.' }),
      source: t.Optional(
        t.String({ description: 'The source of the validation, as per the API request.' }),
      ),
      suggestion: t.Optional(
        t.String({
          description: 'A suggested correction in the event of domain name typos (e.g., gmial.com)',
        }),
      ),
      verdict: t.UnionEnum(['Valid', 'Risky', 'Invalid'], {
        description: 'A generic classification of whether or not the email address is valid.',
        default: undefined,
      }),
    }),
  }),
} as const

export type ValidationsModel = {
  [k in keyof typeof ValidationsModel]: UnwrapSchema<(typeof ValidationsModel)[k]>
}
