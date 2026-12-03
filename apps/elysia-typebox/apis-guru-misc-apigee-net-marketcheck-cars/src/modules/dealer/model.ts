import { t, type UnwrapSchema } from 'elysia'

export const DealerModel = {
  getDealerCarUkByIdParams: t.Object({ id: t.String() }),
  getDealerCarUkByIdQuery: t.Object({
    api_key: t.Optional(t.String()),
    provider: t.Optional(t.Boolean({ default: false })),
  }),
  getDealerParams: t.Object({ id: t.String() }),
  getDealerQuery: t.Object({
    api_key: t.Optional(t.String()),
    provider: t.Optional(t.Boolean({ default: false })),
  }),
  getDealerHeavyEquipmentByIdParams: t.Object({ id: t.String() }),
  getDealerHeavyEquipmentByIdQuery: t.Object({
    api_key: t.Optional(t.String()),
    provider: t.Optional(t.Boolean({ default: false })),
  }),
  getDealerMotorcycleByIdParams: t.Object({ id: t.String() }),
  getDealerMotorcycleByIdQuery: t.Object({
    api_key: t.Optional(t.String()),
    provider: t.Optional(t.Boolean({ default: false })),
  }),
  getDealerRvByIdParams: t.Object({ id: t.String() }),
  getDealerRvByIdQuery: t.Object({
    api_key: t.Optional(t.String()),
    provider: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type DealerModel = { [k in keyof typeof DealerModel]: UnwrapSchema<(typeof DealerModel)[k]> }
