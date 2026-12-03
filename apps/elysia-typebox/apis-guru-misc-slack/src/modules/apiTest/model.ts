import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ApiTestModel = {
  api_testQuery: t.Object({ error: t.Optional(t.String()), foo: t.Optional(t.String()) }),
  api_testResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: t.Object({}),
      title: 'api.test success schema',
      description: 'Schema for successful response api.test method',
    },
  ),
  api_testResponsedefault: t.Object(
    { error: t.String(), ok: DefsOkFalseSchema },
    {
      additionalProperties: t.Object({}),
      title: 'api.test error schema',
      description: 'Schema for error response api.test method',
    },
  ),
} as const

export type ApiTestModel = {
  [k in keyof typeof ApiTestModel]: UnwrapSchema<(typeof ApiTestModel)[k]>
}
