import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, PlacePhotoLookupContentListingSchema } from '../../components/schemas'

export const PlaceLookupModel = {
  List_all_Content_for_PlaceLookup_PhotoParams: t.Object({
    'place-lookupID': t.Integer({ maximum: 9007199254740991 }),
    photoID: t.Integer({ maximum: 9007199254740991 }),
  }),
  List_all_Content_for_PlaceLookup_PhotoHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  List_all_Content_for_PlaceLookup_PhotoResponse200: t.Array(PlacePhotoLookupContentListingSchema),
  List_all_Content_for_PlaceLookup_PhotoResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type PlaceLookupModel = {
  [k in keyof typeof PlaceLookupModel]: UnwrapSchema<(typeof PlaceLookupModel)[k]>
}
