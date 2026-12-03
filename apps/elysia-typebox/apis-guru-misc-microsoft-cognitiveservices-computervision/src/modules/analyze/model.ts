import { t, type UnwrapSchema } from 'elysia'

export const AnalyzeModel = {
  AnalyzeImageQuery: t.Object({
    visualFeatures: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ImageType',
            'Faces',
            'Adult',
            'Categories',
            'Color',
            'Tags',
            'Description',
            'Objects',
            'Brands',
          ],
          { default: undefined },
        ),
      ),
    ),
    details: t.Optional(t.Array(t.UnionEnum(['Celebrities', 'Landmarks'], { default: undefined }))),
    language: t.Optional(t.UnionEnum(['en', 'es', 'ja', 'pt', 'zh'], { default: 'en' })),
    descriptionExclude: t.Optional(
      t.Array(t.UnionEnum(['Celebrities', 'Landmarks'], { default: undefined })),
    ),
  }),
} as const

export type AnalyzeModel = {
  [k in keyof typeof AnalyzeModel]: UnwrapSchema<(typeof AnalyzeModel)[k]>
}
