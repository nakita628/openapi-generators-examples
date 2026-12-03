import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateTaskRequestSchema } from '../components'

export const taskHandler = new Hono()
  .get(
    '/task',
    sValidator(
      'query',
      z.object({
        date_range: z.string().exactOptional(),
        feed_type: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        look_back_days: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        schedule_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task',
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string().exactOptional() })),
    sValidator('json', CreateTaskRequestSchema.meta({ description: 'description not needed' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/task/:task_id', sValidator('param', z.object({ task_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/task/:task_id/download_input_file',
    sValidator('param', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id/download_result_file',
    sValidator('param', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task/:task_id/upload_file',
    sValidator('param', z.object({ task_id: z.string() })),
    sValidator(
      'form',
      z
        .object({
          creationDate: z
            .string()
            .meta({
              description:
                'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
            })
            .exactOptional(),
          fileName: z
            .string()
            .meta({
              description:
                'The name of the file including its extension (for example, xml or csv) to be uploaded.',
            })
            .exactOptional(),
          modificationDate: z
            .string()
            .meta({
              description:
                'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'A content identifier. The only presently supported name is <code>file</code>.',
            })
            .exactOptional(),
          parameters: z
            .record(z.string(), z.string())
            .meta({ description: 'The parameters you want associated with the file.' })
            .exactOptional(),
          readDate: z
            .string()
            .meta({
              description:
                'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
            })
            .exactOptional(),
          size: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'The size of the file.' })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'The file type. The only presently supported type is <code>form-data</code>.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The metadata for the file.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
