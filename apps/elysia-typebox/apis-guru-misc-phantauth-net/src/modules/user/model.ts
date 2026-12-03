import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  postUserBody: t.Object(
    {
      '@id': t.Optional(t.String({ description: "The URL of the user's JSON representation." })),
      address: t.Optional(
        t.Object(
          {
            country: t.Optional(t.String({ description: 'Country name component.' })),
            formatted: t.Optional(
              t.String({
                description:
                  'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
              }),
            ),
            locality: t.Optional(t.String({ description: 'City or locality component.' })),
            postal_code: t.Optional(
              t.String({ description: 'Zip code or postal code component.' }),
            ),
            region: t.Optional(
              t.String({ description: 'State, province, prefecture, or region component.' }),
            ),
            street_address: t.Optional(
              t.String({
                description:
                  'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
              }),
            ),
          },
          { description: "The user's preferred postal address." },
        ),
      ),
      birthdate: t.Optional(
        t.String({
          description:
            "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
        }),
      ),
      email: t.Optional(t.String({ description: "The user's preferred email address." })),
      email_verified: t.Optional(
        t.Boolean({
          description: "True if the user's e-mail address has been verified; otherwise false.",
        }),
      ),
      family_name: t.Optional(t.String({ description: "The user's surname(s) or last name(s)." })),
      gender: t.Optional(
        t.String({
          description: "The enduser's gender. Possible values are: female, male, and unknown.",
        }),
      ),
      given_name: t.Optional(
        t.String({ description: "The user's given name(s) or first name(s)." }),
      ),
      locale: t.Optional(
        t.String({
          description:
            "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
        }),
      ),
      me: t.Optional(t.String({ description: "The simplified URL of the user's profile page." })),
      middle_name: t.Optional(t.String({ description: "The user's middle name(s)." })),
      name: t.Optional(
        t.String({
          description:
            "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
        }),
      ),
      nickname: t.Optional(
        t.String({
          description:
            'A casual name of the User that may or may not be the same as the given_name.',
        }),
      ),
      password: t.Optional(t.String({ description: "The user's generated password." })),
      phone_number: t.Optional(t.String({ description: "The user's preferred telephone number." })),
      phone_number_verified: t.Optional(
        t.Boolean({
          description: "True if the enduser's phone number has been verified; otherwise false.",
        }),
      ),
      picture: t.Optional(t.String({ description: "The URL of the user's profile picture." })),
      preferred_username: t.Optional(
        t.String({
          description:
            'A shorthand name by which the user wishes to be referred to at the Relying Party.',
        }),
      ),
      profile: t.Optional(t.String({ description: "The URL of the user's profile page." })),
      sub: t.String({ description: 'Subject - User identifier at the issuer.' }),
      uid: t.Optional(
        t.String({ description: "The user's simplified, shortened identifier at the Issuer." }),
      ),
      updated_at: t.Optional(
        t.Number({
          description:
            "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
        }),
      ),
      webmail: t.Optional(
        t.String({ description: "The URL of user's mailbox in a webmail application." }),
      ),
      website: t.Optional(t.String({ description: "The URL of the user's webpage or blog." })),
      zoneinfo: t.Optional(
        t.String({
          description:
            "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
        }),
      ),
    },
    {
      example: {
        address: {
          country: 'USA',
          formatted: '160 Washington Walk\nSan Francisco 98239',
          locality: 'San Francisco',
          postal_code: '98239',
          street_address: '160 Washington Walk',
        },
        birthdate: '1950-02-10',
        email: 'john.smith.XPKEFHI@mailinator.com',
        email_verified: false,
        family_name: 'Smith',
        gender: 'male',
        given_name: 'John',
        locale: 'en_US',
        name: 'John Smith',
        nickname: 'John',
        password: 'Opha8TV2',
        phone_number: '747-178-7374',
        phone_number_verified: true,
        picture:
          'https://www.gravatar.com/avatar/54c27dd1891df67163ef53616549933f?s=256&d=https://avatars.phantauth.net/ai/male/Vyb8Yrdv.jpg',
        preferred_username: 'jsmith',
        sub: 'john.smith',
        updated_at: 1518220800,
        zoneinfo: 'America/Chicago',
      },
    },
  ),
  getUserByUsernameParams: t.Object({ username: t.String() }),
  getUserByUsernameResponse200: t.Object({
    '@id': t.Optional(t.String({ description: "The URL of the user's JSON representation." })),
    address: t.Optional(
      t.Object(
        {
          country: t.Optional(t.String({ description: 'Country name component.' })),
          formatted: t.Optional(
            t.String({
              description:
                'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
            }),
          ),
          locality: t.Optional(t.String({ description: 'City or locality component.' })),
          postal_code: t.Optional(t.String({ description: 'Zip code or postal code component.' })),
          region: t.Optional(
            t.String({ description: 'State, province, prefecture, or region component.' }),
          ),
          street_address: t.Optional(
            t.String({
              description:
                'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
            }),
          ),
        },
        { description: "The user's preferred postal address." },
      ),
    ),
    birthdate: t.Optional(
      t.String({
        description:
          "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
      }),
    ),
    email: t.Optional(t.String({ description: "The user's preferred email address." })),
    email_verified: t.Optional(
      t.Boolean({
        description: "True if the user's e-mail address has been verified; otherwise false.",
      }),
    ),
    family_name: t.Optional(t.String({ description: "The user's surname(s) or last name(s)." })),
    gender: t.Optional(
      t.String({
        description: "The enduser's gender. Possible values are: female, male, and unknown.",
      }),
    ),
    given_name: t.Optional(t.String({ description: "The user's given name(s) or first name(s)." })),
    locale: t.Optional(
      t.String({
        description:
          "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
      }),
    ),
    me: t.Optional(t.String({ description: "The simplified URL of the user's profile page." })),
    middle_name: t.Optional(t.String({ description: "The user's middle name(s)." })),
    name: t.Optional(
      t.String({
        description:
          "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
      }),
    ),
    nickname: t.Optional(
      t.String({
        description: 'A casual name of the User that may or may not be the same as the given_name.',
      }),
    ),
    password: t.Optional(t.String({ description: "The user's generated password." })),
    phone_number: t.Optional(t.String({ description: "The user's preferred telephone number." })),
    phone_number_verified: t.Optional(
      t.Boolean({
        description: "True if the enduser's phone number has been verified; otherwise false.",
      }),
    ),
    picture: t.Optional(t.String({ description: "The URL of the user's profile picture." })),
    preferred_username: t.Optional(
      t.String({
        description:
          'A shorthand name by which the user wishes to be referred to at the Relying Party.',
      }),
    ),
    profile: t.Optional(t.String({ description: "The URL of the user's profile page." })),
    sub: t.String({ description: 'Subject - User identifier at the issuer.' }),
    uid: t.Optional(
      t.String({ description: "The user's simplified, shortened identifier at the Issuer." }),
    ),
    updated_at: t.Optional(
      t.Number({
        description:
          "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
      }),
    ),
    webmail: t.Optional(
      t.String({ description: "The URL of user's mailbox in a webmail application." }),
    ),
    website: t.Optional(t.String({ description: "The URL of the user's webpage or blog." })),
    zoneinfo: t.Optional(
      t.String({
        description:
          "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
      }),
    ),
  }),
  getUserByUsernameTokenByKindParams: t.Object({
    username: t.String(),
    kind: t.UnionEnum(["'access'", "'refresh'", "'authorization'", "'id'", "'selfie'", "'plain'"], {
      default: undefined,
    }),
  }),
  getUserByUsernameTokenByKindQuery: t.Object({ scope: t.Optional(t.String()) }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
