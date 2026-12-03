import { t, type UnwrapSchema } from 'elysia'
import { HotelFullDetailSchema, PaginationSchema, RatePlanSchema } from '../../components/schemas'

export const HotelsModel = {
  listHotelsQuery: t.Object({
    name: t.Optional(t.ObjectString({})),
    starRating: t.Optional(t.ObjectString({})),
    country: t.Optional(t.ObjectString({})),
    start: t.Optional(t.String({ example: '2021-05-20' })),
    end: t.Optional(t.String({ example: '2021-05-22' })),
    latitude: t.Optional(
      t.Number({ format: 'double', minimum: -90, maximum: 90, example: 58.386186 }),
    ),
    longitude: t.Optional(
      t.Number({ format: 'double', minimum: -180, maximum: 180, example: -9.952549 }),
    ),
    radius: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 25000 }),
    ),
    hotelIds: t.Optional(
      t.Array(t.String({ example: '8a39290a-bcd0-461e-92c6-38e71a06d2f7' }), {
        example: ['0e25533a-2db2-4894-9db1-4c1ff92d798c,77c272b6-18e6-4036-b9c3-7fc5454e3f6a'],
      }),
    ),
    created: t.Optional(t.ObjectString({})),
    updated: t.Optional(t.ObjectString({})),
    size: t.Optional(
      t.Number({ format: 'int32', minimum: 1, maximum: 300, example: 40, default: 25 }),
    ),
    offset: t.Optional(t.Number({ format: 'int32', example: 25, default: 0 })),
    sortBy: t.Optional(
      t.String({ example: 'name:asc,distance_m:desc', default: 'createdAt:desc' }),
    ),
  }),
  listHotelsResponse200: t.Object({
    data: t.Optional(t.Array(HotelFullDetailSchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  retrieveHotelParams: t.Object({ hotelId: t.String({ format: 'uuid' }) }),
  retrieveHotelQuery: t.Object({
    start: t.Optional(t.String({ example: '2021-05-20' })),
    end: t.Optional(t.String({ example: '2021-05-22' })),
  }),
  listRatePlansForHotelParams: t.Object({ hotelId: t.String({ format: 'uuid' }) }),
  listRatePlansForHotelQuery: t.Object({
    updatedAt: t.Optional(t.ObjectString({})),
    size: t.Optional(
      t.Number({ format: 'int32', minimum: 1, maximum: 300, example: 40, default: 25 }),
    ),
    offset: t.Optional(t.Number({ format: 'int32', example: 25, default: 0 })),
    start: t.Optional(t.String({ example: '2022-05-12' })),
    end: t.Optional(t.String({ example: '2022-05-12' })),
    roomId: t.Optional(
      t.String({ format: 'uuid', example: '6d3a255d-3b22-48a4-8076-3ae3d0ade3d7' }),
    ),
  }),
  listRatePlansForHotelResponse200: t.Object(
    { data: t.Array(RatePlanSchema, { uniqueItems: true }), pagination: PaginationSchema },
    { description: '' },
  ),
  listRatePlanForHotelForRatePlanIdParams: t.Object({
    hotelId: t.String({ format: 'uuid' }),
    ratePlanId: t.Integer({ maximum: 9007199254740991 }),
  }),
  listRatePlanForHotelForRatePlanIdQuery: t.Object({
    updatedAt: t.Optional(t.ObjectString({})),
    size: t.Optional(
      t.Number({ format: 'int32', minimum: 1, maximum: 300, example: 40, default: 25 }),
    ),
    offset: t.Optional(t.Number({ format: 'int32', example: 25, default: 0 })),
    start: t.Optional(t.String({ example: '2022-05-12' })),
    end: t.Optional(t.String({ example: '2022-05-12' })),
    roomTypeId: t.Optional(
      t.String({ format: 'uuid', example: '6d3a255d-3b22-48a4-8076-3ae3d0ade3d7' }),
    ),
  }),
} as const

export type HotelsModel = { [k in keyof typeof HotelsModel]: UnwrapSchema<(typeof HotelsModel)[k]> }
