import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FolderCreateBodySchema, FolderUpdateBodySchema } from '../components'

export const folderHandler = new Hono()
  .get(
    '/folder/listFolders',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/folder/writableFolders', (c) => { throw new Error('Not implemented') })
  .post('/folder/create', sValidator('json', FolderCreateBodySchema), (c) => { throw new Error('Not implemented') })
  .put('/folder/update', sValidator('json', FolderUpdateBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/folder/delete',
    sValidator(
      'query',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
