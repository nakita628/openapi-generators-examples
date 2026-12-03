import { t, type UnwrapSchema } from 'elysia'

export const ImageModel = {
  getCachedImageParams: t.Object({ listingID: t.String(), imageID: t.String() }),
  getCachedImageQuery: t.Object({ api_key: t.Optional(t.String()) }),
} as const

export type ImageModel = { [k in keyof typeof ImageModel]: UnwrapSchema<(typeof ImageModel)[k]> }
