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

export const teamHandler = new Hono().get(
  '/team/:teamname',
  describeRoute({
    description:
      'Use this endpoint to generate a random group of users. The team is generated in a deterministic way, on the basis of the team name given as the path parameter.\nIn the case of identical team names, the endpoint will generate the same team object. The properties of the generated team object are randomly generated on the basis of the team name.\nIn lack of a team name, all calls generate a different team object to the randomly generated team name.',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  '@id': 'https://phantauth.net/team/dream.team',
                  logo: 'https://www.gravatar.com/avatar/0d6fbd4eb21c269933ca5bba043ab4aa?s=256&d=identicon',
                  logo_email: 'dream.team.HIECLNQ@mailinator.com',
                  members: [
                    {
                      '@id': 'https://phantauth.net/user/ariana.riley.hudson',
                      address: {
                        country: 'USA',
                        formatted: '62 Highland Place APT 63\nMiami 30927',
                        locality: 'Miami',
                        postal_code: '30927',
                        street_address: '62 Highland Place APT 63',
                      },
                      birthdate: '1938-11-19',
                      email: 'ariana.riley.hudson.VJ2ABXA@mailinator.com',
                      email_verified: false,
                      family_name: 'Hudson',
                      gender: 'female',
                      given_name: 'Ariana',
                      locale: 'en_US',
                      me: 'https://phantauth.net/~ariana.riley.hudson',
                      middle_name: 'Riley',
                      name: 'Ariana Hudson',
                      nickname: 'Ariana',
                      password: 'cuTCy0IZ',
                      phone_number: '552-769-0026',
                      phone_number_verified: true,
                      picture:
                        'https://www.gravatar.com/avatar/8b0562dd7dd8ff1d8d872fcf58972d6d?s=256&d=https://avatars.phantauth.net/ai/female/BeXDnkey.jpg',
                      preferred_username: 'ahudson',
                      profile: 'https://phantauth.net/user/ariana.riley.hudson/profile',
                      sub: 'ariana.riley.hudson',
                      uid: '1sKcrGacQtY',
                      updated_at: 1542585600,
                      webmail:
                        'https://www.mailinator.com/v3/?zone=public&query=ariana.riley.hudson.VJ2ABXA',
                      website: 'https://phantauth.net',
                      zoneinfo: 'America/Chicago',
                    },
                    {
                      '@id': 'https://phantauth.net/user/madeline.randall',
                      address: {
                        country: 'UnitedKingdom',
                        formatted: '140 Atkins Avenue APT 126\nSan Francisco 48571',
                        locality: 'San Francisco',
                        postal_code: '48571',
                        street_address: '140 Atkins Avenue APT 126',
                      },
                      birthdate: '1966-08-28',
                      email: 'madeline.randall.P545AFI@mailinator.com',
                      email_verified: true,
                      family_name: 'Randall',
                      gender: 'female',
                      given_name: 'Madeline',
                      locale: 'en_GB',
                      me: 'https://phantauth.net/~madeline.randall',
                      name: 'Madeline Randall',
                      nickname: 'Madeline',
                      password: 'xi89SZWX',
                      phone_number: '747-136-9890',
                      phone_number_verified: true,
                      picture:
                        'https://www.gravatar.com/avatar/eb3bac3d1654c56efbb93645770e5a60?s=256&d=https://avatars.phantauth.net/ai/female/pmbkErez.jpg',
                      preferred_username: 'mrandall',
                      profile: 'https://phantauth.net/user/madeline.randall/profile',
                      sub: 'madeline.randall',
                      uid: '5xjXrNaK8eU',
                      updated_at: 1535414400,
                      webmail:
                        'https://www.mailinator.com/v3/?zone=public&query=madeline.randall.P545AFI',
                      website: 'https://phantauth.net',
                      zoneinfo: 'Europe/London',
                    },
                    {
                      '@id': 'https://phantauth.net/user/alexa.brooklyn.rollins',
                      address: {
                        country: 'Canada',
                        formatted: '104 Herzi Street APT 39\nWashington 22412',
                        locality: 'Washington',
                        postal_code: '22412',
                        street_address: '104 Herzi Street APT 39',
                      },
                      birthdate: '1920-02-29',
                      email: 'alexa.brooklyn.rollins.WHW7KNY@mailinator.com',
                      email_verified: false,
                      family_name: 'Rollins',
                      gender: 'female',
                      given_name: 'Alexa',
                      locale: 'fr_CA',
                      me: 'https://phantauth.net/~alexa.brooklyn.rollins',
                      middle_name: 'Brooklyn',
                      name: 'Alexa Rollins',
                      nickname: 'Alexa',
                      password: '8h3tEVhM',
                      phone_number: '335-295-2273',
                      phone_number_verified: true,
                      picture:
                        'https://www.gravatar.com/avatar/404e4bf6b700625b670d84336fa38d52?s=256&d=https://avatars.phantauth.net/ai/female/pmbkyvez.jpg',
                      preferred_username: 'arollins',
                      profile: 'https://phantauth.net/user/alexa.brooklyn.rollins/profile',
                      sub: 'alexa.brooklyn.rollins',
                      uid: 'ji7mQ76imjY',
                      updated_at: 1519776000,
                      webmail:
                        'https://www.mailinator.com/v3/?zone=public&query=alexa.brooklyn.rollins.WHW7KNY',
                      website: 'https://phantauth.net',
                      zoneinfo: 'Canada/Central',
                    },
                    {
                      '@id': 'https://phantauth.net/user/cameron.barnes',
                      address: {
                        country: 'Australia',
                        formatted: '139 Aster Court\nNew York 20333',
                        locality: 'New York',
                        postal_code: '20333',
                        street_address: '139 Aster Court',
                      },
                      birthdate: '1960-07-17',
                      email: 'cameron.barnes.UW4JUXI@mailinator.com',
                      email_verified: false,
                      family_name: 'Barnes',
                      gender: 'male',
                      given_name: 'Cameron',
                      locale: 'en_AU',
                      me: 'https://phantauth.net/~cameron.barnes',
                      name: 'Cameron Barnes',
                      nickname: 'Cameron',
                      password: 'OL4y4cpb',
                      phone_number: '449-465-925',
                      phone_number_verified: true,
                      picture:
                        'https://www.gravatar.com/avatar/6cc04628ef7fb47eaa9a262b56b61e7d?s=256&d=https://avatars.phantauth.net/ai/male/wdL96rej.jpg',
                      preferred_username: 'cbarnes',
                      profile: 'https://phantauth.net/user/cameron.barnes/profile',
                      sub: 'cameron.barnes',
                      uid: 'N4DJJyHMhUg',
                      updated_at: 1531785600,
                      webmail:
                        'https://www.mailinator.com/v3/?zone=public&query=cameron.barnes.UW4JUXI',
                      website: 'https://phantauth.net',
                      zoneinfo: 'Australia/Sydney',
                    },
                    {
                      '@id': 'https://phantauth.net/user/kayden.abbott',
                      address: {
                        country: 'Canada',
                        formatted: '110 Aster Court APT 299\nMiami 16321',
                        locality: 'Miami',
                        postal_code: '16321',
                        street_address: '110 Aster Court APT 299',
                      },
                      birthdate: '2016-02-28',
                      email: 'kayden.abbott.6VBRMHI@mailinator.com',
                      email_verified: true,
                      family_name: 'Abbott',
                      gender: 'unknown',
                      given_name: 'Kayden',
                      locale: 'fr_CA',
                      me: 'https://phantauth.net/~kayden.abbott',
                      name: 'Kayden Abbott',
                      nickname: 'Kayden',
                      password: 'RUEJG2Vj',
                      phone_number: '988-622-6683',
                      phone_number_verified: false,
                      picture:
                        'https://www.gravatar.com/avatar/0e72d45f96c44213f80f10b593ccba13?s=256&d=https://avatars.phantauth.net/ai/unknown/X7axLPay.jpg',
                      preferred_username: 'kabbott',
                      profile: 'https://phantauth.net/user/kayden.abbott/profile',
                      sub: 'kayden.abbott',
                      uid: 'VHNoCwU/+LE',
                      updated_at: 1519776000,
                      webmail:
                        'https://www.mailinator.com/v3/?zone=public&query=kayden.abbott.6VBRMHI',
                      website: 'https://phantauth.net',
                      zoneinfo: 'Canada/Central',
                    },
                  ],
                  name: 'Dream Team',
                  profile: 'https://phantauth.net/team/dream.team/profile',
                  sub: 'dream.team',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  '@id': Type.Optional(
                    Type.String({ description: "URL of the Teams's JSON representation." }),
                  ),
                  logo: Type.Optional(
                    Type.String({
                      description:
                        'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
                    }),
                  ),
                  logo_email: Type.Optional(
                    Type.String({
                      description:
                        'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
                    }),
                  ),
                  members: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The user objects that generate a team member.',
                    }),
                  ),
                  name: Type.Optional(Type.String({ description: 'The displayed team name.' })),
                  profile: Type.Optional(
                    Type.String({ description: 'The URL of the Team profile.' }),
                  ),
                  sub: Type.String({
                    description:
                      'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
                  }),
                }),
              ),
            ),
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get a Team',
    tags: ['Team'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ teamname: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
