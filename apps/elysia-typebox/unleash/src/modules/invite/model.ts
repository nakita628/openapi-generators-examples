import { t, type UnwrapSchema } from 'elysia'

export const InviteModel = {
  validatePublicSignupTokenParams: t.Object({ token: t.String() }),
  validatePublicSignupTokenResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addPublicSignupTokenUserParams: t.Object({ token: t.String() }),
  addPublicSignupTokenUserResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addPublicSignupTokenUserResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
} as const

export type InviteModel = { [k in keyof typeof InviteModel]: UnwrapSchema<(typeof InviteModel)[k]> }
