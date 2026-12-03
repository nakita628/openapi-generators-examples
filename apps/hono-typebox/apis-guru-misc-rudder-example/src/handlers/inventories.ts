import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const inventoriesHandler = new Hono()
  .get('/inventories/info', (c) => { throw new Error('Not implemented') })
  .post(
    '/inventories/upload',
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.String({
            description:
              'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
          }),
        ),
        signature: Type.Optional(
          Type.String({
            description:
              'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/inventories/watcher/restart', (c) => { throw new Error('Not implemented') })
  .post('/inventories/watcher/start', (c) => { throw new Error('Not implemented') })
  .post('/inventories/watcher/stop', (c) => { throw new Error('Not implemented') })
