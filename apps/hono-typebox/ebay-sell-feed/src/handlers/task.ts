import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateTaskRequestSchema } from '../components'

export const taskHandler = new Hono()
  .get(
    '/task',
    tbValidator(
      'query',
      Type.Object({
        date_range: Type.Optional(Type.String()),
        feed_type: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        look_back_days: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        schedule_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task',
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.Optional(Type.String()) })),
    tbValidator('json', CreateTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/task/:task_id', tbValidator('param', Type.Object({ task_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/task/:task_id/download_input_file',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id/download_result_file',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task/:task_id/upload_file',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    tbValidator(
      'form',
      Type.Object(
        {
          creationDate: Type.Optional(
            Type.String({
              description:
                'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
            }),
          ),
          fileName: Type.Optional(
            Type.String({
              description:
                'The name of the file including its extension (for example, xml or csv) to be uploaded.',
            }),
          ),
          modificationDate: Type.Optional(
            Type.String({
              description:
                'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                'A content identifier. The only presently supported name is <code>file</code>.',
            }),
          ),
          parameters: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'The parameters you want associated with the file.',
            }),
          ),
          readDate: Type.Optional(
            Type.String({
              description:
                'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
            }),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(
            Type.String({
              description:
                'The file type. The only presently supported type is <code>form-data</code>.',
            }),
          ),
        },
        { description: 'The metadata for the file.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
