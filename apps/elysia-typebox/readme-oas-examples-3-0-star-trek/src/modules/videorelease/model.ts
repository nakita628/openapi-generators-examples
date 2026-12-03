import { t, type UnwrapSchema } from 'elysia'

export const VideoreleaseModel = {
  getVideoReleaseQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getVideoReleaseSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postVideoReleaseSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postVideoReleaseSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Video release title' })),
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of video release story',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of video release story',
      }),
    ),
    runTimeFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal run time, in minutes',
      }),
    ),
    runTimeTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal run time, in minutes',
      }),
    ),
  }),
} as const

export type VideoreleaseModel = {
  [k in keyof typeof VideoreleaseModel]: UnwrapSchema<(typeof VideoreleaseModel)[k]>
}
