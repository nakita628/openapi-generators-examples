import { t, type UnwrapSchema } from 'elysia'

export const ProvidersModel = {
  GetRemoteLyricsParams: t.Object({ lyricId: t.String() }),
  GetRemoteSubtitlesParams: t.Object({ subtitleId: t.String() }),
} as const

export type ProvidersModel = {
  [k in keyof typeof ProvidersModel]: UnwrapSchema<(typeof ProvidersModel)[k]>
}
