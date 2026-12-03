import { t, type UnwrapSchema } from 'elysia'

export const DelayModel = {
  getDelayByDelayParams: t.Object({ delay: t.Integer({ maximum: 9007199254740991 }) }),
  putDelayByDelayParams: t.Object({ delay: t.Integer({ maximum: 9007199254740991 }) }),
  postDelayByDelayParams: t.Object({ delay: t.Integer({ maximum: 9007199254740991 }) }),
  deleteDelayByDelayParams: t.Object({ delay: t.Integer({ maximum: 9007199254740991 }) }),
  patchDelayByDelayParams: t.Object({ delay: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type DelayModel = { [k in keyof typeof DelayModel]: UnwrapSchema<(typeof DelayModel)[k]> }
