import { t, type UnwrapSchema } from 'elysia'

export const SignInTokensModel = {
  CreateSignInTokenBody: t.Object({
    user_id: t.String({
      description: 'The ID of the user that can use the newly created sign in token',
    }),
    org_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the organization to activate when the user signs in.\nOrganizations must be enabled for the instance, and the user must be a member of the organization.',
        }),
        t.Null(),
      ]),
    ),
    expires_in_seconds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'Optional parameter to specify the life duration of the sign in token in seconds.\nBy default, the duration is 30 days, or 10 minutes when `second_factor_verification` is set.',
        }),
        t.Null(),
      ]),
    ),
    second_factor_verification: t.Optional(
      t.Union([
        t.UnionEnum(['fresh', 'stale'], {
          description:
            "Optional parameter that lets a user with a second factor enabled complete the sign in without being prompted for it.\nWhen omitted, redeeming the token completes only the first factor, and the user must still complete their second factor.\n`fresh`: the second factor is treated as verified at sign in. The session token's `fva` claim reports a second factor age of 0.\n`stale`: the second factor is treated as unverified. The session token's `fva` claim reports the maximum second factor age of 99999, so any reverification that requires a second factor prompts the user to complete one.\nHas no effect for users without a second factor enabled.\nA token created with this parameter signs in a user with a second factor enabled without prompting for it, so `expires_in_seconds` defaults to 10 minutes. We recommend keeping it short.",
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    honor_lockout: t.Optional(
      t.Boolean({
        description:
          'When `true`, creating the token is rejected with a `user_locked` error if the user is locked, and so is redeeming it. A token rejected on redemption stays pending and can be redeemed once the user is unlocked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.',
        default: false,
      }),
    ),
  }),
  RevokeSignInTokenParams: t.Object({ sign_in_token_id: t.String() }),
} as const

export type SignInTokensModel = {
  [k in keyof typeof SignInTokensModel]: UnwrapSchema<(typeof SignInTokensModel)[k]>
}
