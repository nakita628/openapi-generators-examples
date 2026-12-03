import { t, type UnwrapSchema } from 'elysia'

export const TaskModel = {
  getTasksQuery: t.Object({
    date_range: t.Optional(t.String()),
    feed_type: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    look_back_days: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    schedule_id: t.Optional(t.String()),
  }),
  createTaskHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.Optional(t.String()) }),
  getTaskParams: t.Object({ task_id: t.String() }),
  getInputFileParams: t.Object({ task_id: t.String() }),
  getResultFileParams: t.Object({ task_id: t.String() }),
  uploadFileParams: t.Object({ task_id: t.String() }),
  uploadFileBody: t.Form(
    {
      creationDate: t.Optional(
        t.String({
          description:
            'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
        }),
      ),
      fileName: t.Optional(
        t.String({
          description:
            'The name of the file including its extension (for example, xml or csv) to be uploaded.',
        }),
      ),
      modificationDate: t.Optional(
        t.String({
          description:
            'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
        }),
      ),
      name: t.Optional(
        t.String({
          description:
            'A content identifier. The only presently supported name is <code>file</code>.',
        }),
      ),
      parameters: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'The parameters you want associated with the file.',
        }),
      ),
      readDate: t.Optional(
        t.String({
          description:
            'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
        }),
      ),
      size: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The size of the file.',
        }),
      ),
      type: t.Optional(
        t.String({
          description:
            'The file type. The only presently supported type is <code>form-data</code>.',
        }),
      ),
    },
    { description: 'The metadata for the file.' },
  ),
  uploadFileResponse200: t.Object({}),
} as const

export type TaskModel = { [k in keyof typeof TaskModel]: UnwrapSchema<(typeof TaskModel)[k]> }
