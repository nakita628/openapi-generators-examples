import { t, type UnwrapSchema } from 'elysia'

export const LawFileModel = {
  getLawFileParams: t.Object({
    law_id_or_num_or_revision_id: t.String(),
    file_type: t.UnionEnum(['xml', 'json', 'html', 'rtf', 'docx'], {
      title: 'file_type',
      description:
        'ファイル種別:\n  * `xml`         - XML\n  * `json`        - JSON\n  * `html`        - HTML\n  * `rtf`         - RTF\n  * `docx`        - DOCX',
      default: undefined,
    }),
  }),
  getLawFileQuery: t.Object({ asof: t.Optional(t.Date()) }),
} as const

export type LawFileModel = {
  [k in keyof typeof LawFileModel]: UnwrapSchema<(typeof LawFileModel)[k]>
}
