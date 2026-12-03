import { t, type UnwrapSchema } from 'elysia'

export const RoutesModel = {
  findVrfRouteByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findVrfRouteByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  updateVrfRouteByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateVrfRouteByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteVrfRouteByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteVrfRouteByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findVrfRouteEventsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findVrfRouteEventsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
} as const

export type RoutesModel = { [k in keyof typeof RoutesModel]: UnwrapSchema<(typeof RoutesModel)[k]> }
