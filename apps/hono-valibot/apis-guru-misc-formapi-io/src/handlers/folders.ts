import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const foldersHandler = new Hono()
  .get(
    '/folders/',
    sValidator('query', v.partial(v.object({ parent_folder_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/',
    sValidator(
      'json',
      v.pipe(
        v.object({
          folder: v.object({ name: v.string(), parent_folder_id: v.optional(v.string()) }),
        }),
        v.metadata({ examples: [{ folder: { name: 'Folder 3' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id',
    sValidator('param', v.object({ folder_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/move',
    sValidator('param', v.object({ folder_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(v.object({ parent_folder_id: v.string() })),
        v.metadata({ examples: [{ parent_folder_id: 'fld_000000000000000002' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/rename',
    sValidator('param', v.object({ folder_id: v.string() })),
    sValidator(
      'json',
      v.pipe(v.object({ name: v.string() }), v.metadata({ examples: [{ name: 'Folder 3' }] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
