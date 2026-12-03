import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const userRouter = t.router({
  postUser: t.procedure
    .input(
      type({
        '@id?': type('string').describe("The URL of the user's JSON representation."),
        'address?': type({
          'country?': type('string').describe('Country name component.'),
          'formatted?': type('string').describe(
            'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
          ),
          'locality?': type('string').describe('City or locality component.'),
          'postal_code?': type('string').describe('Zip code or postal code component.'),
          'region?': type('string').describe('State, province, prefecture, or region component.'),
          'street_address?': type('string').describe(
            'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
          ),
        }).describe("The user's preferred postal address."),
        'birthdate?': type('string').describe(
          "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
        ),
        'email?': type('string').describe("The user's preferred email address."),
        'email_verified?': type('boolean').describe(
          "True if the user's e-mail address has been verified; otherwise false.",
        ),
        'family_name?': type('string').describe("The user's surname(s) or last name(s)."),
        'gender?': type('string').describe(
          "The enduser's gender. Possible values are: female, male, and unknown.",
        ),
        'given_name?': type('string').describe("The user's given name(s) or first name(s)."),
        'locale?': type('string').describe(
          "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
        ),
        'me?': type('string').describe("The simplified URL of the user's profile page."),
        'middle_name?': type('string').describe("The user's middle name(s)."),
        'name?': type('string').describe(
          "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
        ),
        'nickname?': type('string').describe(
          'A casual name of the User that may or may not be the same as the given_name.',
        ),
        'password?': type('string').describe("The user's generated password."),
        'phone_number?': type('string').describe("The user's preferred telephone number."),
        'phone_number_verified?': type('boolean').describe(
          "True if the enduser's phone number has been verified; otherwise false.",
        ),
        'picture?': type('string').describe("The URL of the user's profile picture."),
        'preferred_username?': type('string').describe(
          'A shorthand name by which the user wishes to be referred to at the Relying Party.',
        ),
        'profile?': type('string').describe("The URL of the user's profile page."),
        sub: type('string').describe('Subject - User identifier at the issuer.'),
        'uid?': type('string').describe(
          "The user's simplified, shortened identifier at the Issuer.",
        ),
        'updated_at?': type('number').describe(
          "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
        ),
        'webmail?': type('string').describe("The URL of user's mailbox in a webmail application."),
        'website?': type('string').describe("The URL of the user's webpage or blog."),
        'zoneinfo?': type('string').describe(
          "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(
      type({
        '@id?': type('string').describe("The URL of the user's JSON representation."),
        'address?': type({
          'country?': type('string').describe('Country name component.'),
          'formatted?': type('string').describe(
            'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
          ),
          'locality?': type('string').describe('City or locality component.'),
          'postal_code?': type('string').describe('Zip code or postal code component.'),
          'region?': type('string').describe('State, province, prefecture, or region component.'),
          'street_address?': type('string').describe(
            'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
          ),
        }).describe("The user's preferred postal address."),
        'birthdate?': type('string').describe(
          "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
        ),
        'email?': type('string').describe("The user's preferred email address."),
        'email_verified?': type('boolean').describe(
          "True if the user's e-mail address has been verified; otherwise false.",
        ),
        'family_name?': type('string').describe("The user's surname(s) or last name(s)."),
        'gender?': type('string').describe(
          "The enduser's gender. Possible values are: female, male, and unknown.",
        ),
        'given_name?': type('string').describe("The user's given name(s) or first name(s)."),
        'locale?': type('string').describe(
          "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
        ),
        'me?': type('string').describe("The simplified URL of the user's profile page."),
        'middle_name?': type('string').describe("The user's middle name(s)."),
        'name?': type('string').describe(
          "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
        ),
        'nickname?': type('string').describe(
          'A casual name of the User that may or may not be the same as the given_name.',
        ),
        'password?': type('string').describe("The user's generated password."),
        'phone_number?': type('string').describe("The user's preferred telephone number."),
        'phone_number_verified?': type('boolean').describe(
          "True if the enduser's phone number has been verified; otherwise false.",
        ),
        'picture?': type('string').describe("The URL of the user's profile picture."),
        'preferred_username?': type('string').describe(
          'A shorthand name by which the user wishes to be referred to at the Relying Party.',
        ),
        'profile?': type('string').describe("The URL of the user's profile page."),
        sub: type('string').describe('Subject - User identifier at the issuer.'),
        'uid?': type('string').describe(
          "The user's simplified, shortened identifier at the Issuer.",
        ),
        'updated_at?': type('number').describe(
          "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
        ),
        'webmail?': type('string').describe("The URL of user's mailbox in a webmail application."),
        'website?': type('string').describe("The URL of the user's webpage or blog."),
        'zoneinfo?': type('string').describe(
          "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUsernameTokenKind: t.procedure
    .input(
      type({
        username: 'string',
        kind: type.enumerated(
          "'access'",
          "'refresh'",
          "'authorization'",
          "'id'",
          "'selfie'",
          "'plain'",
        ),
        'scope?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
