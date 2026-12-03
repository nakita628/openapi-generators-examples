import { t, type UnwrapSchema } from 'elysia'

export const PoliciesModel = {
  PortalAPIPolicyControllerShowParams: t.Object({ id: t.String() }),
  PortalAPIPolicyControllerUpdateParams: t.Object({ id: t.String() }),
  PortalAPIPolicyControllerDeleteParams: t.Object({ id: t.String() }),
  PortalAPIPolicyControllerUpdate2Params: t.Object({ id: t.String() }),
  PortalAPIPolicyControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    group_id: t.Optional(t.String()),
    resource_id: t.Optional(t.String()),
  }),
} as const

export type PoliciesModel = {
  [k in keyof typeof PoliciesModel]: UnwrapSchema<(typeof PoliciesModel)[k]>
}
