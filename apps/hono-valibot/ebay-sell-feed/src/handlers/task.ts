import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateTaskRequestSchema } from '../components'

export const taskHandler = new Hono()
  .get(
    '/task',
    sValidator(
      'query',
      v.partial(
        v.object({
          date_range: v.string(),
          feed_type: v.string(),
          limit: v.string(),
          look_back_days: v.string(),
          offset: v.string(),
          schedule_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task',
    sValidator('header', v.partial(v.object({ 'x-ebay-c-marketplace-id': v.string() }))),
    sValidator('json', v.pipe(CreateTaskRequestSchema, v.description('description not needed'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/task/:task_id', sValidator('param', v.object({ task_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/task/:task_id/download_input_file',
    sValidator('param', v.object({ task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id/download_result_file',
    sValidator('param', v.object({ task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task/:task_id/upload_file',
    sValidator('param', v.object({ task_id: v.string() })),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            creationDate: v.pipe(
              v.string(),
              v.description(
                'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
              ),
            ),
            fileName: v.pipe(
              v.string(),
              v.description(
                'The name of the file including its extension (for example, xml or csv) to be uploaded.',
              ),
            ),
            modificationDate: v.pipe(
              v.string(),
              v.description(
                'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'A content identifier. The only presently supported name is <code>file</code>.',
              ),
            ),
            parameters: v.pipe(
              v.record(v.string(), v.string()),
              v.description('The parameters you want associated with the file.'),
            ),
            readDate: v.pipe(
              v.string(),
              v.description(
                'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
              ),
            ),
            size: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('The size of the file.'),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'The file type. The only presently supported type is <code>form-data</code>.',
              ),
            ),
          }),
        ),
        v.description('The metadata for the file.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
