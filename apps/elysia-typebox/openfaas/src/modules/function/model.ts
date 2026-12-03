import { t, type UnwrapSchema } from 'elysia'

export const FunctionModel = {
  InvokeFunctionParams: t.Object({ functionName: t.String() }),
} as const

export type FunctionModel = {
  [k in keyof typeof FunctionModel]: UnwrapSchema<(typeof FunctionModel)[k]>
}
