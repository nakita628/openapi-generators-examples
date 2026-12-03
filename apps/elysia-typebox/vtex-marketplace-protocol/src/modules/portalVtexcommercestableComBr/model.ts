import { t, type UnwrapSchema } from 'elysia'

export const PortalVtexcommercestableComBrModel = {
  sendCategoryMappingVtexMapperParams: t.Object({ id: t.String({ default: '123456789' }) }),
  sendCategoryMappingVtexMapperHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  vtexMapperRegistrationQuery: t.Object({ an: t.String({ example: 'accountName' }) }),
  vtexMapperRegistrationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type PortalVtexcommercestableComBrModel = {
  [k in keyof typeof PortalVtexcommercestableComBrModel]: UnwrapSchema<
    (typeof PortalVtexcommercestableComBrModel)[k]
  >
}
