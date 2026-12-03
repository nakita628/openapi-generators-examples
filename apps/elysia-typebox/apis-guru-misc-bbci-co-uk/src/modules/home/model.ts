import { t, type UnwrapSchema } from 'elysia'

export const HomeModel = {
  GetProgrammeHighlightsQuery: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    mixin: t.Optional(t.UnionEnum(['live', 'promotions'], { default: undefined })),
  }),
} as const

export type HomeModel = { [k in keyof typeof HomeModel]: UnwrapSchema<(typeof HomeModel)[k]> }
