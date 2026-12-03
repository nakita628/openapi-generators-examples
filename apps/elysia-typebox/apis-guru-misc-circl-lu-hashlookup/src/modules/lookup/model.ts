import { t, type UnwrapSchema } from 'elysia'

export const LookupModel = {
  get_lookup_md5Params: t.Object({ md5: t.String() }),
  get_lookup_sha1Params: t.Object({ sha1: t.String() }),
  get_lookup_sha256Params: t.Object({ sha256: t.String() }),
} as const

export type LookupModel = { [k in keyof typeof LookupModel]: UnwrapSchema<(typeof LookupModel)[k]> }
