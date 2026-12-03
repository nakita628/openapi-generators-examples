import { t, type UnwrapSchema } from 'elysia'
import { PublicKeyEntitySchema } from '../../components/schemas'

export const PublicKeysModel = {
  GetPublicKeysQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetPublicKeysResponse200: t.Array(PublicKeyEntitySchema),
  PostPublicKeysBody: t.Form({
    public_key: t.String({ description: 'Actual contents of SSH key.' }),
    title: t.String({ example: 'My Main Key', description: 'Internal reference for key.' }),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  }),
  GetPublicKeysIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeletePublicKeysIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchPublicKeysIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchPublicKeysIdBody: t.Form({
    title: t.String({ example: 'My Main Key', description: 'Internal reference for key.' }),
  }),
} as const

export type PublicKeysModel = {
  [k in keyof typeof PublicKeysModel]: UnwrapSchema<(typeof PublicKeysModel)[k]>
}
