import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const inventoriesHandler = new Hono()
  .get('/inventories/info', (c) => { throw new Error('Not implemented') })
  .post(
    '/inventories/upload',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
            }),
          ),
          signature: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/inventories/watcher/restart', (c) => { throw new Error('Not implemented') })
  .post('/inventories/watcher/start', (c) => { throw new Error('Not implemented') })
  .post('/inventories/watcher/stop', (c) => { throw new Error('Not implemented') })
