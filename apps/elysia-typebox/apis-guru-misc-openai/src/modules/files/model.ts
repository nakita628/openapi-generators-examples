import { t, type UnwrapSchema } from 'elysia'

export const FilesModel = {
  createFileBody: t.Form(
    {
      file: t.File({
        description:
          'Name of the [JSON Lines](https://jsonlines.readthedocs.io/en/latest/) file to be uploaded.\n\nIf the `purpose` is set to "fine-tune", each line is a JSON record with "prompt" and "completion" fields representing your [training examples](/docs/guides/fine-tuning/prepare-training-data).\n',
      }),
      purpose: t.String({
        description:
          'The intended purpose of the uploaded documents.\n\nUse "fine-tune" for [Fine-tuning](/docs/api-reference/fine-tunes). This allows us to validate the format of the uploaded file.\n',
      }),
    },
    { additionalProperties: false },
  ),
  retrieveFileParams: t.Object({ file_id: t.String() }),
  deleteFileParams: t.Object({ file_id: t.String() }),
  downloadFileParams: t.Object({ file_id: t.String() }),
  downloadFileResponse200: t.String(),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
