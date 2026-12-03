import { t, type UnwrapSchema } from 'elysia'
import { PresenceSchema, UserSchema } from '../../components/schemas'

export const UsersModel = {
  searchUserQuery: t.Object({ name: t.String({ maxLength: 2048 }) }),
  searchUserResponse200: t.Array(UserSchema),
  addLabelBody: t.Object({
    label: t.String({ maxLength: 2048, description: 'The label value to add' }),
  }),
  removeLabelParams: t.Object({ labelId: t.String({ maxLength: 2048 }) }),
  searchUsersListQuery: t.Object({
    name: t.Array(t.String({ maxLength: 2048 })),
    returnFullUserInfo: t.Optional(t.Boolean({ default: false })),
    secondaryLookup: t.Optional(t.Boolean({ default: false })),
  }),
  searchUsersListResponse200: t.Array(UserSchema),
  getPresenceQuery: t.Object({ userIds: t.Array(t.String({ maxLength: 6500 })) }),
  getPresenceResponse200: t.Array(PresenceSchema),
  setUserPresenceBody: t.Object({
    clearDND: t.Optional(
      t.BooleanString({ description: 'Clear the DND of the user.', default: false }),
    ),
    dndUntil: t.Optional(
      t.Date({
        description:
          'Timestamp until the DND state of the user is active. This field is mandatory when the state is set to DND.',
      }),
    ),
    state: t.String({ maxLength: 2048, description: "The user's presence." }),
    statusMessage: t.Optional(
      t.String({
        maxLength: 2048,
        description: 'An optional status message that is displayed instead of the location',
      }),
    ),
  }),
  updateProfileBody: t.Object({
    firstname: t.Optional(
      t.String({ maxLength: 128, description: 'The new firstname of the user' }),
    ),
    jobTitle: t.Optional(
      t.String({ maxLength: 128, description: 'The new job title of the user' }),
    ),
    lastname: t.Optional(t.String({ maxLength: 128, description: 'The new lastname of the user' })),
    locale: t.Optional(
      t.UnionEnum(
        [
          'EN_US',
          'DE_DE',
          'EN_GB',
          'ES_ES',
          'FR_FR',
          'IT_IT',
          'RU_RU',
          'ZH_HANS_CN',
          'PT_BR',
          'NL_NL',
          'CA_ES',
        ],
        {
          description:
            'The new locale of the user. One of EN_US, DE_DE, EN_GB, ES_ES, FR_FR, IT_IT, RU_RU, ZH_HANS_CN.',
          default: undefined,
        },
      ),
    ),
  }),
  getUserByEmailAddressParams: t.Object({ emailAddress: t.String({ maxLength: 2048 }) }),
  getUserByEmailAddressQuery: t.Object({ secondaryLookup: t.Optional(t.Boolean()) }),
  getUserByIdParams: t.Object({ emailAddress: t.String({ maxLength: 2048 }) }),
  getUserPresenceParams: t.Object({ emailAddress: t.String({ maxLength: 2048 }) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
