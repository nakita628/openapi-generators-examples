import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    sValidator('query', v.object({ old: v.string(), plain: v.string(), verify: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/installstatus.jsp', (c) => { throw new Error('Not implemented') })
  .post('/crx/packmgr/service.jsp', sValidator('query', v.object({ cmd: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/service/.json/:path',
    sValidator('param', v.object({ path: v.string() })),
    sValidator(
      'query',
      v.object({
        cmd: v.string(),
        groupName: v.optional(v.string()),
        packageName: v.optional(v.string()),
        packageVersion: v.optional(v.string()),
        _charset_: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('form', v.partial(v.object({ package: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/service/script.html', (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/update.jsp',
    sValidator(
      'query',
      v.object({
        groupName: v.string(),
        packageName: v.string(),
        version: v.string(),
        path: v.string(),
        filter: v.optional(v.string()),
        _charset_: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/server/crx.default/jcr:root/.1.json', (c) => { throw new Error('Not implemented') })
