import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DocumentSchema } from '../components'

export const documentsHandler = new Hono()
  .post(
    '/documents',
    sValidator('header', v.partial(v.object({ 'x-requested-verification-code': v.string() }))),
    sValidator('json', DocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          skipContent: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/documents/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/documents/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-requested-verification-code': v.string() }))),
    sValidator('json', DocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
