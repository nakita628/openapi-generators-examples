import { t, type UnwrapSchema } from 'elysia'

export const ContentModel = {
  getContentByAspectIdParams: t.Object({
    aspectId: t.UnionEnum(
      ['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'],
      { default: 'complete' },
    ),
  }),
  getContentByAspectIdByCivixDocumentIdParams: t.Object({
    aspectId: t.UnionEnum(
      ['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'],
      { default: 'complete' },
    ),
    civixDocumentId: t.String({ default: 'statreg' }),
  }),
} as const

export type ContentModel = {
  [k in keyof typeof ContentModel]: UnwrapSchema<(typeof ContentModel)[k]>
}
