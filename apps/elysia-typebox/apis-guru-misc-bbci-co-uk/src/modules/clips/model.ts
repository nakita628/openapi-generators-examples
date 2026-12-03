import { t, type UnwrapSchema } from 'elysia'

export const ClipsModel = {
  Get_Clips_Params: t.Object({
    pid: t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
  }),
  Get_Clips_Query: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
  }),
} as const

export type ClipsModel = { [k in keyof typeof ClipsModel]: UnwrapSchema<(typeof ClipsModel)[k]> }
