import { t, type UnwrapSchema } from 'elysia'

export const DescribeModel = {
  DescribeImageQuery: t.Object({
    maxCandidates: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    language: t.Optional(t.UnionEnum(['en', 'es', 'ja', 'pt', 'zh'], { default: 'en' })),
    descriptionExclude: t.Optional(
      t.Array(t.UnionEnum(['Celebrities', 'Landmarks'], { default: undefined })),
    ),
  }),
} as const

export type DescribeModel = {
  [k in keyof typeof DescribeModel]: UnwrapSchema<(typeof DescribeModel)[k]>
}
