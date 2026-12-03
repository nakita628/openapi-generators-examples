import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const userHandler = new Hono()
  .post(
    '/user',
    describeRoute({
      description:
        'To create a selfie token from the user data, you need an opaqe string token, which contains the encoded user properties sent in the request.\nLater, the selfie token can be used as a login name. In this case, the user data is included in the selfie token, that is, the user properties are taken from the token.\nBy the use of a selfie token, you can use your own user objects during the authentication process.\n\nIts use, however, is limited by its relatively large size (more than 100 characters), which exceeds the maximum size of the user name in several systems.',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {
                response: {
                  value:
                    'eyJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiZGlyIn0..3FlrxAUU5W8t31Rw.2JMhWkDz4aTGnvo4f2T5htzwwtzaUYbNzDZ4zAiqCepjhM5IX6pZMDQohr2M3u5liARhiObS1j1wlpNRdYz6YIDaLNZoRwHml-5LY8s8_1lgC4EQqAag3z9qrCoxc4LCkinruwQAeYuFiGq0YB6pp2FzQKDYh41RA_t3sgqsKAPG3Ql7X_Z0NMa0wMaBYxTLHn-lPbZOSWu3-nQzNQ8652HuBDY3JubCt_0hOBGCuhjrIX1fmq8RJb61pNFvWuJ8CHhx6fAoWi0hCETkYJ27gnrOy_jiPIThcyLrB7pouQ9Xs9xXtPdumfRScX7zx-kE9j_RyJ-HEG7WLBZkKJSHfqMCKB3dVxVdJ6DE3cYkADBb7J_8YLOKgMv1Jiw9yEZjoTQ39LtPBVCsubLPuI3k1SrYvZchNfJWbkFr9YlB46UzTnkt3VYvPfstLYXpYl--o9UIbZMM2wtyi24Szoq-GvPtNRXLvAZt2QeMB8ZGqPC7DcCgs4pba4X1uS0b_-oyjmI1azCve-5ov5UQZ9VRjBiVf3IlMFs2276A5hsxm-x-JcspBD4T83iSzObEnYM5gVX2FLD_QPt61TYknufuSkFyhgSyM8Zw4s1L4zLCljEqtGWFzOg3KrpKH7b4NQN1nuY2NEkhVrrAKZJeUM55KMRXdBTXTUOyWk2hObZs325_2F9mjYE1QTnGHHhuzFLT0uRxxf1HmcguzTfeorwk626Ed_VtSDygH0wbHuV7YOlt6VYkuEknzqS62NINPNkuvCKmkBjl1tIeCaaXXMb_fVcTL-9rueG9YxY4RpX0tvPN25zwuj3wXiEh11YlUnmD3zFh3QoKbJ0GQc8Xc5z0vj59NXMPQUC36xQ0O7KVIY7uKYbKVf71wtKY2rq4sYuWbm0vdOiab0lzvYv3-R5v79KPuq03AyPZeWOfmSPpnTRo4WA6geXID-KAEFkboL_SxHU7r--MpqL2tFeF7nS2IFNYjRchr19LWqZ9bvXtEyfsiqgQAzPmGOQ.QPl0yBPkyUxlb7WuxcOmeA\n',
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a User Selfie',
      tags: ['User'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            '@id': Type.Optional(
              Type.String({ description: "The URL of the user's JSON representation." }),
            ),
            address: Type.Optional(
              Type.Object(
                {
                  country: Type.Optional(Type.String({ description: 'Country name component.' })),
                  formatted: Type.Optional(
                    Type.String({
                      description:
                        'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                    }),
                  ),
                  locality: Type.Optional(
                    Type.String({ description: 'City or locality component.' }),
                  ),
                  postal_code: Type.Optional(
                    Type.String({ description: 'Zip code or postal code component.' }),
                  ),
                  region: Type.Optional(
                    Type.String({
                      description: 'State, province, prefecture, or region component.',
                    }),
                  ),
                  street_address: Type.Optional(
                    Type.String({
                      description:
                        'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                    }),
                  ),
                },
                { description: "The user's preferred postal address." },
              ),
            ),
            birthdate: Type.Optional(
              Type.String({
                description:
                  "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
              }),
            ),
            email: Type.Optional(
              Type.String({ description: "The user's preferred email address." }),
            ),
            email_verified: Type.Optional(
              Type.Boolean({
                description:
                  "True if the user's e-mail address has been verified; otherwise false.",
              }),
            ),
            family_name: Type.Optional(
              Type.String({ description: "The user's surname(s) or last name(s)." }),
            ),
            gender: Type.Optional(
              Type.String({
                description:
                  "The enduser's gender. Possible values are: female, male, and unknown.",
              }),
            ),
            given_name: Type.Optional(
              Type.String({ description: "The user's given name(s) or first name(s)." }),
            ),
            locale: Type.Optional(
              Type.String({
                description:
                  "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
              }),
            ),
            me: Type.Optional(
              Type.String({ description: "The simplified URL of the user's profile page." }),
            ),
            middle_name: Type.Optional(Type.String({ description: "The user's middle name(s)." })),
            name: Type.Optional(
              Type.String({
                description:
                  "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
              }),
            ),
            nickname: Type.Optional(
              Type.String({
                description:
                  'A casual name of the User that may or may not be the same as the given_name.',
              }),
            ),
            password: Type.Optional(Type.String({ description: "The user's generated password." })),
            phone_number: Type.Optional(
              Type.String({ description: "The user's preferred telephone number." }),
            ),
            phone_number_verified: Type.Optional(
              Type.Boolean({
                description:
                  "True if the enduser's phone number has been verified; otherwise false.",
              }),
            ),
            picture: Type.Optional(
              Type.String({ description: "The URL of the user's profile picture." }),
            ),
            preferred_username: Type.Optional(
              Type.String({
                description:
                  'A shorthand name by which the user wishes to be referred to at the Relying Party.',
              }),
            ),
            profile: Type.Optional(
              Type.String({ description: "The URL of the user's profile page." }),
            ),
            sub: Type.String({ description: 'Subject - User identifier at the issuer.' }),
            uid: Type.Optional(
              Type.String({
                description: "The user's simplified, shortened identifier at the Issuer.",
              }),
            ),
            updated_at: Type.Optional(
              Type.Number({
                description:
                  "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
              }),
            ),
            webmail: Type.Optional(
              Type.String({ description: "The URL of user's mailbox in a webmail application." }),
            ),
            website: Type.Optional(
              Type.String({ description: "The URL of the user's webpage or blog." }),
            ),
            zoneinfo: Type.Optional(
              Type.String({
                description:
                  "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
              }),
            ),
          },
          {
            examples: [
              {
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
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:username',
    describeRoute({
      description:
        'Use this endpoint to generate a random user. The user is generated in a deterministic way, on the bases of the user name given as a path parameter.\nIn the case of identical user names, the endpoint will generate the same user object. The properties of the generated user object are randomly generated on the basis of the user name.\nIn lack of a user name, all calls generate a different user object to the randomly generated user name.\n\nBy providing an email address as the `username` parameter, you can customize the user picture by the use of the gravatar associated with the email address.\n\nIf the `username` parameter contains at least one dot (`.`) or space (` `) character, the whole name is produced from the parameter, rather than being generated.\nIn this case, these cahracters play the role of separator between the units of the full name (family name, given name).`\n\nThe result is always a user object. If you want to generate multiple users in one single step, you can do it by the use of *Team* generation.\nThe members of a team are users randomly generated from the team name.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    '@id': 'https://phantauth.net/user/john.smith',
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
                    me: 'https://phantauth.net/~john.smith',
                    name: 'John Smith',
                    nickname: 'John',
                    password: 'Opha8TV2',
                    phone_number: '747-178-7374',
                    phone_number_verified: true,
                    picture:
                      'https://www.gravatar.com/avatar/54c27dd1891df67163ef53616549933f?s=256&d=https://avatars.phantauth.net/ai/male/Vyb8Yrdv.jpg',
                    preferred_username: 'jsmith',
                    profile: 'https://phantauth.net/user/john.smith/profile',
                    sub: 'john.smith',
                    uid: 'tf+gMsdUWj0',
                    updated_at: 1518220800,
                    webmail: 'https://www.mailinator.com/v3/?zone=public&query=john.smith.XPKEFHI',
                    website: 'https://phantauth.net',
                    zoneinfo: 'America/Chicago',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    '@id': Type.Optional(
                      Type.String({ description: "The URL of the user's JSON representation." }),
                    ),
                    address: Type.Optional(
                      Type.Object(
                        {
                          country: Type.Optional(
                            Type.String({ description: 'Country name component.' }),
                          ),
                          formatted: Type.Optional(
                            Type.String({
                              description:
                                'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                            }),
                          ),
                          locality: Type.Optional(
                            Type.String({ description: 'City or locality component.' }),
                          ),
                          postal_code: Type.Optional(
                            Type.String({ description: 'Zip code or postal code component.' }),
                          ),
                          region: Type.Optional(
                            Type.String({
                              description: 'State, province, prefecture, or region component.',
                            }),
                          ),
                          street_address: Type.Optional(
                            Type.String({
                              description:
                                'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                            }),
                          ),
                        },
                        { description: "The user's preferred postal address." },
                      ),
                    ),
                    birthdate: Type.Optional(
                      Type.String({
                        description:
                          "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
                      }),
                    ),
                    email: Type.Optional(
                      Type.String({ description: "The user's preferred email address." }),
                    ),
                    email_verified: Type.Optional(
                      Type.Boolean({
                        description:
                          "True if the user's e-mail address has been verified; otherwise false.",
                      }),
                    ),
                    family_name: Type.Optional(
                      Type.String({ description: "The user's surname(s) or last name(s)." }),
                    ),
                    gender: Type.Optional(
                      Type.String({
                        description:
                          "The enduser's gender. Possible values are: female, male, and unknown.",
                      }),
                    ),
                    given_name: Type.Optional(
                      Type.String({ description: "The user's given name(s) or first name(s)." }),
                    ),
                    locale: Type.Optional(
                      Type.String({
                        description:
                          "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
                      }),
                    ),
                    me: Type.Optional(
                      Type.String({
                        description: "The simplified URL of the user's profile page.",
                      }),
                    ),
                    middle_name: Type.Optional(
                      Type.String({ description: "The user's middle name(s)." }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description:
                          "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
                      }),
                    ),
                    nickname: Type.Optional(
                      Type.String({
                        description:
                          'A casual name of the User that may or may not be the same as the given_name.',
                      }),
                    ),
                    password: Type.Optional(
                      Type.String({ description: "The user's generated password." }),
                    ),
                    phone_number: Type.Optional(
                      Type.String({ description: "The user's preferred telephone number." }),
                    ),
                    phone_number_verified: Type.Optional(
                      Type.Boolean({
                        description:
                          "True if the enduser's phone number has been verified; otherwise false.",
                      }),
                    ),
                    picture: Type.Optional(
                      Type.String({ description: "The URL of the user's profile picture." }),
                    ),
                    preferred_username: Type.Optional(
                      Type.String({
                        description:
                          'A shorthand name by which the user wishes to be referred to at the Relying Party.',
                      }),
                    ),
                    profile: Type.Optional(
                      Type.String({ description: "The URL of the user's profile page." }),
                    ),
                    sub: Type.String({ description: 'Subject - User identifier at the issuer.' }),
                    uid: Type.Optional(
                      Type.String({
                        description: "The user's simplified, shortened identifier at the Issuer.",
                      }),
                    ),
                    updated_at: Type.Optional(
                      Type.Number({
                        description:
                          "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
                      }),
                    ),
                    webmail: Type.Optional(
                      Type.String({
                        description: "The URL of user's mailbox in a webmail application.",
                      }),
                    ),
                    website: Type.Optional(
                      Type.String({ description: "The URL of the user's webpage or blog." }),
                    ),
                    zoneinfo: Type.Optional(
                      Type.String({
                        description:
                          "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a User',
      tags: ['User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:username/token/:kind',
    describeRoute({
      description:
        'It is used to generate OpenID Connect tokens as path parameters to a user of a given name.\n\nThis method is mainly used in the testing process, when, for example, the token received from the normal authenticaton flow is not available to the test code.\nGenerating an access token, for example, will let you avoid authentication, and immediately call an operation requiring the access token.',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {
                response: {
                  value:
                    'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJqb3NoLnNtaXRoIiwidG9rZW5fa2luZCI6IkFDQ0VTUyIsInNjb3BlIjoib3BlbmlkIHByb2ZpbGUgZW1haWwgYWRkcmVzcyBwaG9uZSBpbmRpZWF1dGggdWlkIiwiZXhwIjoxNTU2ODg5NzcxLCJpYXQiOjE1NTY4ODkxNzF9.YBQ_6GlQ1iXjk6OKU7meJhlg3iRDEgeTqnBFdeLDJyI\n',
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a User Token',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          kind: Type.Union([
            Type.Literal("'access'"),
            Type.Literal("'refresh'"),
            Type.Literal("'authorization'"),
            Type.Literal("'id'"),
            Type.Literal("'selfie'"),
            Type.Literal("'plain'"),
          ]),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ scope: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
