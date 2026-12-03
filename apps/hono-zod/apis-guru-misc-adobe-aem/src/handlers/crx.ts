import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    sValidator('query', z.object({ old: z.string(), plain: z.string(), verify: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/installstatus.jsp', (c) => { throw new Error('Not implemented') })
  .post('/crx/packmgr/service.jsp', sValidator('query', z.object({ cmd: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/service/.json/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'query',
      z.object({
        cmd: z.string(),
        groupName: z.string().exactOptional(),
        packageName: z.string().exactOptional(),
        packageVersion: z.string().exactOptional(),
        _charset_: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
        recursive: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('form', z.object({ package: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/service/script.html', (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/update.jsp',
    sValidator(
      'query',
      z.object({
        groupName: z.string(),
        packageName: z.string(),
        version: z.string(),
        path: z.string(),
        filter: z.string().exactOptional(),
        _charset_: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/server/crx.default/jcr:root/.1.json', (c) => { throw new Error('Not implemented') })
