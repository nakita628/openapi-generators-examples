import { t, type UnwrapSchema } from 'elysia'

export const StaticModel = {
  getStaticWebVideoFileParams: t.Object({ filename: t.String() }),
  getStaticPrivateWebVideoFileParams: t.Object({ filename: t.String() }),
  getStaticPrivateWebVideoFileQuery: t.Object({ videoFileToken: t.Optional(t.String()) }),
  getStaticHLSFileParams: t.Object({ filename: t.String() }),
  getStaticPrivateHLSFileParams: t.Object({ filename: t.String() }),
  getStaticPrivateHLSFileQuery: t.Object({
    videoFileToken: t.Optional(t.String()),
    reinjectVideoFileToken: t.Optional(t.Boolean()),
  }),
} as const

export type StaticModel = { [k in keyof typeof StaticModel]: UnwrapSchema<(typeof StaticModel)[k]> }
