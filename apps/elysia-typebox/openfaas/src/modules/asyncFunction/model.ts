import { t, type UnwrapSchema } from 'elysia'

export const AsyncFunctionModel = {
  InvokeAsyncParams: t.Object({ functionName: t.String() }),
} as const

export type AsyncFunctionModel = {
  [k in keyof typeof AsyncFunctionModel]: UnwrapSchema<(typeof AsyncFunctionModel)[k]>
}
