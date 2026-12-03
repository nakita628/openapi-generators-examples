import { t, type UnwrapSchema } from 'elysia'

export const ProgramModel = {
  optInToProgramResponse200: t.Object({}),
  optOutOfProgramResponse200: t.Object({}),
} as const

export type ProgramModel = {
  [k in keyof typeof ProgramModel]: UnwrapSchema<(typeof ProgramModel)[k]>
}
