import { t, type UnwrapSchema } from 'elysia'
import { FindPlacesModelSchema } from '../../components/schemas'

export const FindPlacesPrefixModel = {
  find_places_prefix_find_places_prefix_getQuery: t.Object({
    text: t.String({ title: 'Text', description: 'Place name or ZIP code' }),
    language: t.Optional(
      t.UnionEnum(['cs', 'en', 'de', 'es', 'fr', 'pl', 'pt'], {
        title: 'Language',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    key: t.Optional(
      t.String({
        title: 'Key',
        description:
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      }),
    ),
  }),
  find_places_prefix_find_places_prefix_getResponse200: t.Array(FindPlacesModelSchema, {
    title: 'Response Find Places Prefix Find Places Prefix Get',
  }),
} as const

export type FindPlacesPrefixModel = {
  [k in keyof typeof FindPlacesPrefixModel]: UnwrapSchema<(typeof FindPlacesPrefixModel)[k]>
}
