import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getLandingPageQuery: t.Object({ f: t.Optional(t.String()) }),
  getLandingPageResponse200: t.Object({
    title: t.Optional(t.String({ example: 'Meteorological data server' })),
    description: t.Optional(
      t.String({
        example:
          'Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.',
      }),
    ),
    links: t.Array(
      t.Object({
        href: t.String({
          example: 'https://example.com/collections/monitoringsites/locations/1234',
        }),
        rel: t.String({ example: 'alternate' }),
        type: t.Optional(t.String({ example: 'application/geo+json' })),
        hreflang: t.Optional(t.String({ example: 'en' })),
        title: t.Optional(t.String({ example: 'Monitoring site name' })),
        length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        templated: t.Optional(
          t.Boolean({
            description:
              'defines if the link href value is a template with values requiring replacement',
          }),
        ),
      }),
      {
        example: {
          href: 'https://example.org/edr/collections',
          hreflang: 'en',
          rel: 'data',
          type: 'application/json',
          title: '',
        },
      },
    ),
    keywords: t.Optional(t.Array(t.String(), { example: 'Temperature' })),
    provider: t.Optional(
      t.Object({
        name: t.Optional(t.String({ description: 'Name of organization providing the service' })),
        url: t.Optional(t.String({ description: 'Link to service providers website' })),
      }),
    ),
    contact: t.Optional(
      t.Object({
        email: t.Optional(t.String({ description: 'Email address of service provider' })),
        phone: t.Optional(t.String({ description: 'Phone number of service provider' })),
        fax: t.Optional(t.String({ description: 'Fax number of service provider' })),
        hours: t.Optional(t.String()),
        instructions: t.Optional(t.String()),
        address: t.Optional(t.String()),
        postalCode: t.Optional(t.String()),
        city: t.Optional(t.String()),
        stateorprovince: t.Optional(t.String()),
        country: t.Optional(t.String()),
      }),
    ),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
