import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesHandler = new Hono()
  .get('/files/:file_id/', sValidator('param', v.object({ file_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/files/:file_id/',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            { data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/',
    sValidator('param', v.object({ file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:version_id/',
    sValidator('param', v.object({ file_id: v.string(), version_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
