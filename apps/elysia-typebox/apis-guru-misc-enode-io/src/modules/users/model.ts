import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  deleteUsersUseridParams: t.Object({ userId: t.String({ minLength: 1 }) }),
  deleteUsersUseridAuthorizationParams: t.Object({ userId: t.String({ minLength: 1 }) }),
  postUsersUseridLinkParams: t.Object({ userId: t.String({ minLength: 1 }) }),
  postUsersUseridLinkBody: t.Object({
    forceLanguage: t.Optional(
      t.String({
        example: 'nb-NO',
        description:
          "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
      }),
    ),
    linkMultiple: t.Optional(
      t.Boolean({
        description:
          'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
        default: false,
      }),
    ),
    userImage: t.Optional(
      t.String({
        example: 'https://cdn.website.example/user/x/profile.jpg',
        description:
          'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
      }),
    ),
    userName: t.Optional(
      t.String({
        example: 'Ola',
        description:
          "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
      }),
    ),
    vendor: t.Optional(
      t.UnionEnum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'], {
        example: 'TESLA',
        description:
          'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
        default: undefined,
      }),
    ),
  }),
  postUsersUseridLinkResponse200: t.Object({
    linkState: t.Optional(
      t.String({ example: 'ZjE2MzMxMGFiYmU4MzcxOTU1ZmRjMTU5NGU2ZmE4YTU3NjViMzIwY2YzNG' }),
    ),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
