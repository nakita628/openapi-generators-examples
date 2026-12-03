import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetContentClassificationLabelsResponseSchema } from '../components'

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

export const contentClassificationLabelsHandler = new Hono().get(
  '/content_classification_labels',
  describeRoute({
    summary: 'Gets information about Twitch content classification labels.',
    description:
      'Gets information about Twitch content classification labels.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    tags: ['CCLs'],
    externalDocs: {
      description: 'Get Content Classification Labels',
      url: 'https://dev.twitch.tv/docs/api/reference#get-content-classification-labels',
    },
    operationId: 'get-content-classification-labels',
    responses: {
      '200': {
        description: 'Successfully retrieved the list of CCLs available.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetContentClassificationLabelsResponseSchema)),
            examples: {
              Example: {
                description:
                  "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/content_classification_labels' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                value: {
                  data: [
                    {
                      id: 'DebatedSocialIssuesAndPolitics',
                      description:
                        'Discussions or debates about politics or sensitive social issues such as elections, civic integrity, military conflict, and civil rights in a polarizing manner.',
                      name: 'Politics and Sensitive Social Issues',
                    },
                    {
                      id: 'DrugsIntoxication',
                      description:
                        'Excessive tobacco glorification or promotion, any marijuana consumption/use, legal drug and alcohol induced intoxication, discussions of illegal drugs.',
                      name: 'Drugs, Intoxication, or Excessive Tobacco Use',
                    },
                    {
                      id: 'Gambling',
                      description:
                        'Participating in online or in-person gambling, poker or fantasy sports, that involve the exchange of real money.',
                      name: 'Gambling',
                    },
                    {
                      id: 'MatureGame',
                      description:
                        'Games that are rated Mature or less suitable for a younger audience.',
                      name: 'Mature-rated game',
                    },
                    {
                      id: 'ProfanityVulgarity',
                      description:
                        'Prolonged, and repeated use of obscenities, profanities, and vulgarities, especially as a regular part of speech.',
                      name: 'Significant Profanity or Vulgarity',
                    },
                    {
                      id: 'SexualThemes',
                      description:
                        'Content that focuses on sexualized physical attributes and activities, sexual topics, or experiences.',
                      name: 'Sexual Themes',
                    },
                    {
                      id: 'ViolentGraphic',
                      description:
                        'Simulations and/or depictions of realistic violence, gore, extreme injury, or death.',
                      name: 'Violent and Graphic Depictions',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      '400': { description: '' },
      '401': { description: '' },
      '500': { description: '' },
    },
    security: [{ twitch_auth: [] }],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ locale: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
