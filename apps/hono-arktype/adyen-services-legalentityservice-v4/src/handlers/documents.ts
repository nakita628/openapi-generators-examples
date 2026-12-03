import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DocumentSchema } from '../components'

export const documentsHandler = new Hono()
  .post(
    '/documents',
    sValidator('header', type({ 'x-requested-verification-code?': 'string' })),
    sValidator('json', DocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'skipContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/documents/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/documents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-requested-verification-code?': 'string' })),
    sValidator('json', DocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
