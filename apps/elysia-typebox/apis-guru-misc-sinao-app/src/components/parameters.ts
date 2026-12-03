import { t } from 'elysia'

export const AppIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const EstablishmentsParamsSchema = t.Array(
  t.Object({
    email: t.Optional(t.String({ description: 'Add one email' })),
    emails: t.Optional(t.Array(t.String(), { description: 'Replace all emails' })),
    name: t.Optional(t.String()),
    nic: t.Optional(
      t.String({ pattern: '/^[0-9]{5}$/i', description: 'Establishment number (french NIC)' }),
    ),
    phone: t.Optional(t.String({ description: 'Add one phone' })),
    phones: t.Optional(t.Array(t.String(), { description: 'Replace all phones' })),
    place: t.Optional(
      t.Object({
        administrative_area_level1: t.Optional(t.String()),
        administrative_area_level2: t.Optional(t.String()),
        administrative_area_level3: t.Optional(t.String()),
        country: t.Optional(t.String()),
        countryiso2: t.Optional(t.String()),
        formatted_address: t.Optional(
          t.String({ description: 'Address formatted for intelligent analysis by google maps' }),
        ),
        latitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        locality: t.Optional(t.String()),
        longitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        postal_code: t.Optional(t.String()),
        route: t.Optional(t.String()),
        route2: t.Optional(t.String()),
        street_number: t.Optional(t.String()),
        sublocality: t.Optional(t.String()),
      }),
    ),
  }),
)

export const FiltersParamsSchema = t.Array(
  t.Object({
    comparator: t.Optional(
      t.UnionEnum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'], { default: undefined }),
    ),
    name: t.Optional(t.String()),
    value: t.Optional(t.String()),
  }),
)

export const HeadquartersParamsSchema = t.Object({
  email: t.Optional(t.String({ description: 'Add one email' })),
  emails: t.Optional(t.Array(t.String(), { description: 'Replace all emails' })),
  name: t.Optional(t.String()),
  nic: t.Optional(
    t.String({ pattern: '/^[0-9]{5}$/i', description: 'Establishment number (french NIC)' }),
  ),
  phone: t.Optional(t.String({ description: 'Add one phone' })),
  phones: t.Optional(t.Array(t.String(), { description: 'Replace all phones' })),
  place: t.Optional(
    t.Object({
      administrative_area_level1: t.Optional(t.String()),
      administrative_area_level2: t.Optional(t.String()),
      administrative_area_level3: t.Optional(t.String()),
      country: t.Optional(t.String()),
      countryiso2: t.Optional(t.String()),
      formatted_address: t.Optional(
        t.String({ description: 'Address formatted for intelligent analysis by google maps' }),
      ),
      latitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      locality: t.Optional(t.String()),
      longitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      postal_code: t.Optional(t.String()),
      route: t.Optional(t.String()),
      route2: t.Optional(t.String()),
      street_number: t.Optional(t.String()),
      sublocality: t.Optional(t.String()),
    }),
  ),
})

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 10000, default: 10 })

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const OrderParamsSchema = t.Array(
  t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    name: t.Optional(t.String()),
  }),
)

export const RelationshipParamsSchema = t.Union([t.Object({}), t.Null()])

export const SearchParamsSchema = t.String()
