import { t, type UnwrapSchema } from 'elysia'

export const JudgeModel = {
  getJudgeByIdParams: t.Object({
    judgeId: t.String({ minLength: 18, maxLength: 18, example: 'JUDGgue04d2894de7a' }),
  }),
} as const

export type JudgeModel = { [k in keyof typeof JudgeModel]: UnwrapSchema<(typeof JudgeModel)[k]> }
