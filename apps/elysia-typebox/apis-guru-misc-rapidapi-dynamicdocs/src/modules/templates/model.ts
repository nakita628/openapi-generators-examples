import { t, type UnwrapSchema } from 'elysia'

export const TemplatesModel = {
  compileParams: t.Object({ 'template-token': t.String({ example: '7a582350acb835ed' }) }),
  compileQuery: t.Object({
    'doc-url-expires-in': t.Optional(t.Integer({ maximum: 9007199254740991, example: 3600 })),
    'latex-compiler': t.Optional(t.UnionEnum(['pdflatex', 'lualatex'], { default: undefined })),
    'latex-runs ': t.Optional(t.Integer({ minimum: 1, maximum: 3 })),
    'main-file-name': t.Optional(t.String({ example: 'inputFile.tex' })),
    'doc-file-name': t.Optional(t.String({ example: 'brilliantDocument' })),
  }),
  compileHeaders: t.Object({
    'content-type': t.String({ example: 'application/json', default: 'application/json' }),
  }),
  compileBody: t.Object({}),
  compileResponse200: t.Object({}),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
