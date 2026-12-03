import { t, type UnwrapSchema } from 'elysia'

export const FileModel = {
  story_post_fileQuery: t.Object({ include_outline: t.Optional(t.Boolean()) }),
  story_post_fileBody: t.Form(
    { file: t.Optional(t.Files()) },
    {
      title: 'Open Office Xml document (e.g., xlsx, pptx file)',
      description: 'A pptx or xlsx object from which to start creation of a story',
    },
  ),
  story_post_file_jsonQuery: t.Object({ include_outline: t.Optional(t.Boolean()) }),
  story_id_file_postParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_file_postQuery: t.Object({
    replace_existing: t.Optional(t.Boolean()),
    obsolete_id: t.Optional(t.String({ format: 'uuid' })),
    include_outline: t.Optional(t.Boolean()),
  }),
  story_id_file_postBody: t.Form(
    { file: t.Optional(t.Files()) },
    {
      title: 'Open Office Xml document (e.g., xlsx, pptx file)',
      description: 'A pptx or xlsx object from which to start creation of a story',
    },
  ),
  story_id_file_ooxmlautomationid_getParams: t.Object({
    id: t.String({ format: 'uuid' }),
    ooxml_automation_id: t.String({ format: 'uuid' }),
  }),
  story_id_file_ooxmlautomationid_deleteParams: t.Object({
    id: t.String({ format: 'uuid' }),
    ooxml_automation_id: t.String({ format: 'uuid' }),
  }),
} as const

export type FileModel = { [k in keyof typeof FileModel]: UnwrapSchema<(typeof FileModel)[k]> }
