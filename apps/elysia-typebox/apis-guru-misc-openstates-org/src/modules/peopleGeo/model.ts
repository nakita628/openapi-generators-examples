import { t, type UnwrapSchema } from 'elysia'

export const PeopleGeoModel = {
  people_geo_people_geo_getQuery: t.Object({
    lat: t.Number({ title: 'Lat', description: 'Latitude of point.' }),
    lng: t.Number({ title: 'Lng', description: 'Longitude of point.' }),
    include: t.Optional(
      t.Array(
        t.UnionEnum(['other_names', 'other_identifiers', 'links', 'sources', 'offices'], {
          title: 'PersonInclude',
          description: 'An enumeration.',
          default: undefined,
        }),
        { description: 'Additional information to include in the response.', default: [] },
      ),
    ),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
  }),
  people_geo_people_geo_getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
} as const

export type PeopleGeoModel = {
  [k in keyof typeof PeopleGeoModel]: UnwrapSchema<(typeof PeopleGeoModel)[k]>
}
