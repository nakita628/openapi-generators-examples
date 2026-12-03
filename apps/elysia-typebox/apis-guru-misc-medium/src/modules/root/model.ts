import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getResponse200: t.Object({
    developer: t.Optional(
      t.String({ example: 'Nishu Jain', description: "Full name of the API's developer" }),
    ),
    documentation: t.Optional(
      t.String({
        example: 'https://docs.mediumapi.com',
        description: "Link to the Medium API's documentation",
      }),
    ),
    email: t.Optional(
      t.String({ example: 'nishu@mediumapi.com', description: 'Email ID of the developer' }),
    ),
    linkedin: t.Optional(
      t.String({
        example: 'https://www.linkedin.com/company/medium-api',
        description: 'LinkedIn Page URL',
      }),
    ),
    name: t.Optional(t.String({ example: 'Medium API', description: 'Full name of the API' })),
    twitter: t.Optional(
      t.String({ example: 'https://twitter.com/medium_api', description: 'Twitter Profile URL' }),
    ),
    website: t.Optional(
      t.String({
        example: 'https://mediumapi.com',
        description: "Link to the Medium API's website",
      }),
    ),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
