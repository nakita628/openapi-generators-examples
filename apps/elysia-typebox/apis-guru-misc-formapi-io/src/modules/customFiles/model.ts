import { t, type UnwrapSchema } from 'elysia'

export const CustomFilesModel = {
  createCustomFileFromUploadBody: t.Object(
    { cache_id: t.String({ minLength: 1 }) },
    {
      additionalProperties: false,
      example: { cache_id: '00000000000000001.pdf' },
      title: 'create_custom_file_data',
    },
  ),
  createCustomFileFromUploadResponse201: t.Object(
    {
      custom_file: t.Object(
        { id: t.String(), url: t.String() },
        { additionalProperties: false, title: 'custom_file' },
      ),
      errors: t.Optional(t.Array(t.String())),
      status: t.UnionEnum(['success', 'error'], { default: undefined }),
    },
    { title: 'create_custom_file_response' },
  ),
} as const

export type CustomFilesModel = {
  [k in keyof typeof CustomFilesModel]: UnwrapSchema<(typeof CustomFilesModel)[k]>
}
