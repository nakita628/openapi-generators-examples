import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FolderCreateBodySchema, FolderUpdateBodySchema } from '../components'

export const folderHandler = new Hono()
  .get(
    '/folder/listFolders',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
