import { t, type UnwrapSchema } from 'elysia'

export const OpenapiModel = {
  getOpenapiByVersion_openapiParams: t.Object({ version: t.String() }),
  getOpenapiByVersion_openapiResponse200: t.Object({}),
  getOpenapiByVersion_openapiResponse404: t.Object({ message: t.Optional(t.String()) }),
  getOpenapiByVersion_openapiResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type OpenapiModel = {
  [k in keyof typeof OpenapiModel]: UnwrapSchema<(typeof OpenapiModel)[k]>
}
