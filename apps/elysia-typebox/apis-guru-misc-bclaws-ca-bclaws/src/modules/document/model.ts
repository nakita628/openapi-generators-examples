import { t, type UnwrapSchema } from 'elysia'

export const DocumentModel = {
  getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdParams: t.Object({
    aspectId: t.UnionEnum(
      ['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'],
      { default: 'complete' },
    ),
    civixIndexId: t.String({ default: 'statreg' }),
    civixDocumentId: t.String({ default: '01009_01' }),
  }),
  getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdSearchBySearchStringParams: t.Object({
    aspectId: t.UnionEnum(
      ['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'],
      { default: 'complete' },
    ),
    civixIndexId: t.String({ default: 'statreg' }),
    civixDocumentId: t.String({ default: '01009_01' }),
    searchString: t.String({ default: 'water' }),
  }),
  getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdXmlParams: t.Object({
    aspectId: t.UnionEnum(
      ['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'],
      { default: 'complete' },
    ),
    civixIndexId: t.String({ default: 'statreg' }),
    civixDocumentId: t.String({ default: '01009_01' }),
  }),
  getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdXmlSearchBySearchStringParams: t.Object({
    aspectId: t.UnionEnum(
      ['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'],
      { default: 'complete' },
    ),
    civixIndexId: t.String({ default: 'statreg' }),
    civixDocumentId: t.String({ default: '01009_01' }),
    searchString: t.String({ default: 'water' }),
  }),
} as const

export type DocumentModel = {
  [k in keyof typeof DocumentModel]: UnwrapSchema<(typeof DocumentModel)[k]>
}
