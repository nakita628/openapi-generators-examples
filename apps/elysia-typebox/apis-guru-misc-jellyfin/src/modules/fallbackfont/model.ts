import { t, type UnwrapSchema } from 'elysia'
import { FontFileSchema } from '../../components/schemas'

export const FallbackfontModel = {
  GetFallbackFontListResponse200: t.Array(FontFileSchema),
  GetFallbackFontParams: t.Object({
    name: t.String({ description: 'The name of the fallback font file to get.' }),
  }),
} as const

export type FallbackfontModel = {
  [k in keyof typeof FallbackfontModel]: UnwrapSchema<(typeof FallbackfontModel)[k]>
}
