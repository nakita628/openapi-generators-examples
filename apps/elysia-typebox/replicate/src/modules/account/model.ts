import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  accountGetResponse200: t.Object({
    avatar_url: t.Optional(
      t.String({ format: 'uri', description: 'The avatar URL for the account.' }),
    ),
    github_url: t.Optional(
      t.String({ format: 'uri', description: 'The GitHub URL of the account.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the account.' })),
    type: t.UnionEnum(['organization', 'user'], {
      description: 'The account type. Can be a user or an organization.',
      default: undefined,
    }),
    username: t.String({ description: 'The username of the account.' }),
  }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
