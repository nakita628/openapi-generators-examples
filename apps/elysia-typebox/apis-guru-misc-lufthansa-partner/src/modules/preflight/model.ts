import { t, type UnwrapSchema } from 'elysia'

export const PreflightModel = {
  AutoCheckInParams: t.Object({ ticketnumber: t.String() }),
  AutoCheckInQuery: t.Object({ emailAddress: t.String() }),
  AutoCheckInHeaders: t.Object({ accept: t.String() }),
  AutoCheckInResponse200: t.String(),
} as const

export type PreflightModel = {
  [k in keyof typeof PreflightModel]: UnwrapSchema<(typeof PreflightModel)[k]>
}
