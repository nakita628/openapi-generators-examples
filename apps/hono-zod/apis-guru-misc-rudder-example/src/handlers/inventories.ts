import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inventoriesHandler = new Hono()
  .get('/inventories/info', (c) => { throw new Error('Not implemented') })
  .post(
    '/inventories/upload',
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
          })
          .exactOptional(),
        signature: z
          .file()
          .meta({
            description:
              'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/inventories/watcher/restart', (c) => { throw new Error('Not implemented') })
  .post('/inventories/watcher/start', (c) => { throw new Error('Not implemented') })
  .post('/inventories/watcher/stop', (c) => { throw new Error('Not implemented') })
