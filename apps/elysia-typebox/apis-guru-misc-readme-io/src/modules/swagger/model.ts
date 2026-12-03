import { t, type UnwrapSchema } from 'elysia'

export const SwaggerModel = {
  uploadSwaggerBody: t.Form({ swagger: t.Optional(t.File({ description: 'Swagger file' })) }),
  updateSwaggerParams: t.Object({ id: t.String() }),
  updateSwaggerBody: t.Form({ swagger: t.Optional(t.File({ description: 'Swagger file' })) }),
  deleteSwaggerParams: t.Object({ id: t.String() }),
} as const

export type SwaggerModel = {
  [k in keyof typeof SwaggerModel]: UnwrapSchema<(typeof SwaggerModel)[k]>
}
