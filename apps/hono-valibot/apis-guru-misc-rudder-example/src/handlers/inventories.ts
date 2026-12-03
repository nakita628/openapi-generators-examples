import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inventoriesHandler = new Hono()
  .get('/inventories/info', (c) => { throw new Error('Not implemented') })
  .post(
    '/inventories/upload',
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.file(),
            v.description(
              'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
            ),
          ),
          signature: v.pipe(
            v.file(),
            v.description(
              'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/inventories/watcher/restart', (c) => { throw new Error('Not implemented') })
  .post('/inventories/watcher/start', (c) => { throw new Error('Not implemented') })
  .post('/inventories/watcher/stop', (c) => { throw new Error('Not implemented') })
