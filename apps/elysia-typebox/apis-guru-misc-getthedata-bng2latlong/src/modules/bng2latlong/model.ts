import { t, type UnwrapSchema } from 'elysia'

export const Bng2latlongModel = {
  getBng2latlongByEastingByNorthingParams: t.Object({
    easting: t.Integer({ maximum: 9007199254740991 }),
    northing: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBng2latlongByEastingByNorthingResponse200: t.Object({
    easting: t.Optional(t.Integer({ maximum: 9007199254740991, example: 326897 })),
    error: t.Optional(
      t.String({
        example:
          'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
      }),
    ),
    latitude: t.Optional(t.Number({ example: 55.95271 })),
    longitude: t.Optional(t.Number({ example: -3.17227 })),
    northing: t.Optional(t.Integer({ maximum: 9007199254740991, example: 673919 })),
    status: t.Optional(t.UnionEnum(['ok', 'error'], { default: undefined })),
  }),
} as const

export type Bng2latlongModel = {
  [k in keyof typeof Bng2latlongModel]: UnwrapSchema<(typeof Bng2latlongModel)[k]>
}
