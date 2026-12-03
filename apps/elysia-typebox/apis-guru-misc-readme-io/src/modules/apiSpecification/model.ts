import { t, type UnwrapSchema } from 'elysia'

export const ApiSpecificationModel = {
  getAPISpecificationQuery: t.Object({
    perPage: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getAPISpecificationHeaders: t.Object({ 'x-readme-version': t.String() }),
  uploadAPISpecificationHeaders: t.Object({ 'x-readme-version': t.String() }),
  uploadAPISpecificationBody: t.Form({
    spec: t.Optional(t.File({ description: 'OpenAPI/Swagger file' })),
  }),
  updateAPISpecificationParams: t.Object({ id: t.String() }),
  updateAPISpecificationBody: t.Form({
    spec: t.Optional(t.File({ description: 'OpenAPI/Swagger file' })),
  }),
  deleteAPISpecificationParams: t.Object({ id: t.String() }),
} as const

export type ApiSpecificationModel = {
  [k in keyof typeof ApiSpecificationModel]: UnwrapSchema<(typeof ApiSpecificationModel)[k]>
}
