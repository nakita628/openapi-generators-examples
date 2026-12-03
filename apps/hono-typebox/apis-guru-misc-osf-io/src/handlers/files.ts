import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesHandler = new Hono()
  .get('/files/:file_id/', tbValidator('param', Type.Object({ file_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/files/:file_id/',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {},
        {
          examples: [
            { data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' } },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:version_id/',
    tbValidator('param', Type.Object({ file_id: Type.String(), version_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
