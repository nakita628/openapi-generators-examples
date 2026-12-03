import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    sValidator('query', type({ old: 'string', plain: 'string', verify: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/installstatus.jsp', (c) => { throw new Error('Not implemented') })
  .post('/crx/packmgr/service.jsp', sValidator('query', type({ cmd: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/service/.json/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator(
      'query',
      type({
        cmd: 'string',
        'groupName?': 'string',
        'packageName?': 'string',
        'packageVersion?': 'string',
        '_charset_?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('form', type({ 'package?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/service/script.html', (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/update.jsp',
    sValidator(
      'query',
      type({
        groupName: 'string',
        packageName: 'string',
        version: 'string',
        path: 'string',
        'filter?': 'string',
        '_charset_?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/server/crx.default/jcr:root/.1.json', (c) => { throw new Error('Not implemented') })
