import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateTaskRequestSchema } from '../components'

export const taskHandler = new Hono()
  .get(
    '/task',
    sValidator(
      'query',
      type({
        'date_range?': 'string',
        'feed_type?': 'string',
        'limit?': 'string',
        'look_back_days?': 'string',
        'offset?': 'string',
        'schedule_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task',
    sValidator('header', type({ 'x-ebay-c-marketplace-id?': 'string' })),
    sValidator('json', CreateTaskRequestSchema.describe('description not needed')),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/task/:task_id', sValidator('param', type({ task_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/task/:task_id/download_input_file',
    sValidator('param', type({ task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id/download_result_file',
    sValidator('param', type({ task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task/:task_id/upload_file',
    sValidator('param', type({ task_id: 'string' })),
    sValidator(
      'form',
      type({
        'creationDate?': type('string').describe(
          'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
        ),
        'fileName?': type('string').describe(
          'The name of the file including its extension (for example, xml or csv) to be uploaded.',
        ),
        'modificationDate?': type('string').describe(
          'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
        ),
        'name?': type('string').describe(
          'A content identifier. The only presently supported name is <code>file</code>.',
        ),
        'parameters?': type({ '[string]': 'string' }).describe(
          'The parameters you want associated with the file.',
        ),
        'readDate?': type('string').describe(
          'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
        ),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The size of the file.'),
        'type?': type('string').describe(
          'The file type. The only presently supported type is <code>form-data</code>.',
        ),
      }).describe('The metadata for the file.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
