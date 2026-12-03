import { t } from 'elysia'

export const TokeninfoSchema = t.Object({
  audience: t.Optional(
    t.String({
      description: 'Who is the intended audience for this token. In general the same as issued_to.',
    }),
  ),
  email: t.Optional(
    t.String({
      description:
        'The email address of the user. Present only if the email scope is present in the request.',
    }),
  ),
  expires_in: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The expiry time of the token, as number of seconds left until expiry.',
    }),
  ),
  issued_to: t.Optional(
    t.String({ description: 'To whom was the token issued to. In general the same as audience.' }),
  ),
  scope: t.Optional(
    t.String({ description: 'The space separated list of scopes granted to this token.' }),
  ),
  user_id: t.Optional(t.String({ description: 'The obfuscated user id.' })),
  verified_email: t.Optional(
    t.Boolean({
      description:
        'Boolean flag which is true if the email address is verified. Present only if the email scope is present in the request.',
    }),
  ),
})

export const UserinfoSchema = t.Object({
  email: t.Optional(t.String({ description: "The user's email address." })),
  family_name: t.Optional(t.String({ description: "The user's last name." })),
  gender: t.Optional(t.String({ description: "The user's gender." })),
  given_name: t.Optional(t.String({ description: "The user's first name." })),
  hd: t.Optional(
    t.String({
      description: 'The hosted domain e.g. example.com if the user is Google apps user.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The obfuscated ID of the user.' })),
  link: t.Optional(t.String({ description: 'URL of the profile page.' })),
  locale: t.Optional(t.String({ description: "The user's preferred locale." })),
  name: t.Optional(t.String({ description: "The user's full name." })),
  picture: t.Optional(t.String({ description: "URL of the user's picture image." })),
  verified_email: t.Optional(
    t.Boolean({
      description:
        "Boolean flag which is true if the email address is verified. Always verified because we only return the user's primary email address.",
      default: true,
    }),
  ),
})
