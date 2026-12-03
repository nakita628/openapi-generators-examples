import { t, type UnwrapSchema } from 'elysia'

export const SandboxModel = {
  getSandboxBySandboxIdParams: t.Object({
    sandboxId: t.Union([t.String({ description: 'Sandbox Id' }), t.Null()]),
  }),
  deleteSandboxBySandboxIdParams: t.Object({
    sandboxId: t.Union([t.String({ description: 'Sandbox Id' }), t.Null()]),
  }),
} as const

export type SandboxModel = {
  [k in keyof typeof SandboxModel]: UnwrapSchema<(typeof SandboxModel)[k]>
}
