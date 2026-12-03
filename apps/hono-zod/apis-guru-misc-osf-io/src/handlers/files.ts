import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesHandler = new Hono()
  .get('/files/:file_id/', sValidator('param', z.object({ file_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/files/:file_id/',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'json',
      z
        .object({})
        .meta({
          examples: [
            { data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' } },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/',
    sValidator('param', z.object({ file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:version_id/',
    sValidator('param', z.object({ file_id: z.string(), version_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
