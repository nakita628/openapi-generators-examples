import { t, type UnwrapSchema } from 'elysia'

export const StaticModel = {
  getStaticStreamingPlaylistsHlsPrivateByFilenameParams: t.Object({ filename: t.String() }),
  getStaticStreamingPlaylistsHlsPrivateByFilenameQuery: t.Object({
    videoFileToken: t.Optional(t.String()),
    reinjectVideoFileToken: t.Optional(t.Boolean()),
  }),
  getStaticStreamingPlaylistsHlsByFilenameParams: t.Object({ filename: t.String() }),
  getStaticWebseedPrivateByFilenameParams: t.Object({ filename: t.String() }),
  getStaticWebseedPrivateByFilenameQuery: t.Object({ videoFileToken: t.Optional(t.String()) }),
  getStaticWebseedByFilenameParams: t.Object({ filename: t.String() }),
} as const

export type StaticModel = { [k in keyof typeof StaticModel]: UnwrapSchema<(typeof StaticModel)[k]> }
