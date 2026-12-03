import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const foldersHandler = new Hono()
  .get(
    '/folders/',
    tbValidator('query', Type.Object({ parent_folder_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/',
    tbValidator(
      'json',
      Type.Object(
        {
          folder: Type.Object({
            name: Type.String(),
            parent_folder_id: Type.Optional(Type.String()),
          }),
        },
        { examples: [{ folder: { name: 'Folder 3' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/move',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { parent_folder_id: Type.Optional(Type.String()) },
        { examples: [{ parent_folder_id: 'fld_000000000000000002' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/rename',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator('json', Type.Object({ name: Type.String() }, { examples: [{ name: 'Folder 3' }] })),
    (c) => { throw new Error('Not implemented') },
  )
