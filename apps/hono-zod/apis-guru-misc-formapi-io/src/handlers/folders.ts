import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const foldersHandler = new Hono()
  .get(
    '/folders/',
    sValidator('query', z.object({ parent_folder_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/',
    sValidator(
      'json',
      z
        .object({
          folder: z.object({ name: z.string(), parent_folder_id: z.string().exactOptional() }),
        })
        .meta({ examples: [{ folder: { name: 'Folder 3' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id',
    sValidator('param', z.object({ folder_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/move',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator(
      'json',
      z
        .object({ parent_folder_id: z.string().exactOptional() })
        .meta({ examples: [{ parent_folder_id: 'fld_000000000000000002' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/rename',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator('json', z.object({ name: z.string() }).meta({ examples: [{ name: 'Folder 3' }] })),
    (c) => { throw new Error('Not implemented') },
  )
