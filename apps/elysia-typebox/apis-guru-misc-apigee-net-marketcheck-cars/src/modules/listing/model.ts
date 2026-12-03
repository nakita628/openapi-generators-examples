import { t, type UnwrapSchema } from 'elysia'

export const ListingModel = {
  getListingCarAuctionByIdParams: t.Object({ id: t.String() }),
  getListingCarAuctionByIdQuery: t.Object({
    api_key: t.Optional(t.String()),
    append_api_key: t.Optional(t.Boolean({ default: true })),
    include_relevant_links: t.Optional(t.Boolean({ default: false })),
  }),
  getListingCarAuctionByIdExtraParams: t.Object({ id: t.String() }),
  getListingCarAuctionByIdExtraQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingCarAuctionByIdMediaParams: t.Object({ id: t.String() }),
  getListingCarAuctionByIdMediaQuery: t.Object({
    api_key: t.Optional(t.String()),
    append_api_key: t.Optional(t.Boolean({ default: true })),
  }),
  getListingCarFsboByIdParams: t.Object({ id: t.String() }),
  getListingCarFsboByIdQuery: t.Object({
    api_key: t.Optional(t.String()),
    append_api_key: t.Optional(t.Boolean({ default: true })),
    include_relevant_links: t.Optional(t.Boolean({ default: false })),
  }),
  getListingCarFsboByIdExtraParams: t.Object({ id: t.String() }),
  getListingCarFsboByIdExtraQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingCarFsboByIdMediaParams: t.Object({ id: t.String() }),
  getListingCarFsboByIdMediaQuery: t.Object({
    api_key: t.Optional(t.String()),
    append_api_key: t.Optional(t.Boolean({ default: true })),
  }),
  getListingCarUkByIdParams: t.Object({ id: t.String() }),
  getListingCarUkByIdQuery: t.Object({
    api_key: t.Optional(t.String()),
    append_api_key: t.Optional(t.Boolean({ default: true })),
  }),
  getListingCarUkByIdExtraParams: t.Object({ id: t.String() }),
  getListingCarUkByIdExtraQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingCarUkByIdMediaParams: t.Object({ id: t.String() }),
  getListingCarUkByIdMediaQuery: t.Object({
    api_key: t.Optional(t.String()),
    append_api_key: t.Optional(t.Boolean({ default: true })),
  }),
  getListingParams: t.Object({ id: t.String() }),
  getListingQuery: t.Object({
    api_key: t.Optional(t.String()),
    append_api_key: t.Optional(t.Boolean({ default: true })),
    include_relevant_links: t.Optional(t.Boolean({ default: false })),
  }),
  getListingCarByIdExtraParams: t.Object({ id: t.String() }),
  getListingCarByIdExtraQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingCarByIdMediaParams: t.Object({ id: t.String() }),
  getListingCarByIdMediaQuery: t.Object({
    api_key: t.Optional(t.String()),
    append_api_key: t.Optional(t.Boolean({ default: true })),
  }),
  getListingHeavyEquipmentByIdParams: t.Object({ id: t.String() }),
  getListingHeavyEquipmentByIdQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingHeavyEquipmentByIdExtraParams: t.Object({ id: t.String() }),
  getListingHeavyEquipmentByIdExtraQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingHeavyEquipmentByIdMediaParams: t.Object({ id: t.String() }),
  getListingHeavyEquipmentByIdMediaQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingMotorcycleByIdParams: t.Object({ id: t.String() }),
  getListingMotorcycleByIdQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingMotorcycleByIdExtraParams: t.Object({ id: t.String() }),
  getListingMotorcycleByIdExtraQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingMotorcycleByIdMediaParams: t.Object({ id: t.String() }),
  getListingMotorcycleByIdMediaQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingRvUkByIdParams: t.Object({ id: t.String() }),
  getListingRvUkByIdQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingRvUkByIdExtraParams: t.Object({ id: t.String() }),
  getListingRvUkByIdExtraQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingRvUkByIdMediaParams: t.Object({ id: t.String() }),
  getListingRvUkByIdMediaQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingRvByIdParams: t.Object({ id: t.String() }),
  getListingRvByIdQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingRvByIdExtraParams: t.Object({ id: t.String() }),
  getListingRvByIdExtraQuery: t.Object({ api_key: t.Optional(t.String()) }),
  getListingRvByIdMediaParams: t.Object({ id: t.String() }),
  getListingRvByIdMediaQuery: t.Object({ api_key: t.Optional(t.String()) }),
} as const

export type ListingModel = {
  [k in keyof typeof ListingModel]: UnwrapSchema<(typeof ListingModel)[k]>
}
