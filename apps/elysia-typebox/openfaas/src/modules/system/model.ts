import { t, type UnwrapSchema } from 'elysia'
import { FunctionStatusSchema } from '../../components/schemas'

export const SystemModel = {
  GetFunctionsResponse200: t.Array(FunctionStatusSchema),
  ScaleFunctionParams: t.Object({ functionName: t.String() }),
  GetFunctionStatusParams: t.Object({ functionName: t.String() }),
  GetFunctionStatusQuery: t.Object({ namespace: t.Optional(t.String()) }),
  GetFunctionLogsQuery: t.Object({
    name: t.String(),
    namespace: t.Optional(t.String()),
    instance: t.Optional(t.String()),
    tail: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    follow: t.Optional(t.Boolean()),
    since: t.Optional(t.Date()),
  }),
} as const

export type SystemModel = { [k in keyof typeof SystemModel]: UnwrapSchema<(typeof SystemModel)[k]> }
