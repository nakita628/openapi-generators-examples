import { t, type UnwrapSchema } from 'elysia'

export const AstronomicalobjectModel = {
  getAstronomicalObjectQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getAstronomicalObjectSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postAstronomicalObjectSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postAstronomicalObjectSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Astronomical object name' })),
    astronomicalObjectType: t.Optional(t.String({ description: 'Type of astronomical object' })),
    locationUid: t.Optional(
      t.String({
        description: 'Unique ID of astronomical object containing objects being searched',
      }),
    ),
  }),
} as const

export type AstronomicalobjectModel = {
  [k in keyof typeof AstronomicalobjectModel]: UnwrapSchema<(typeof AstronomicalobjectModel)[k]>
}
