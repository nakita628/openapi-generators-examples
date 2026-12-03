import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/info/details/:endpointName',
    sValidator(
      'param',
      v.object({
        endpointName: v.pipe(v.string(), v.metadata({ examples: ['listAcceptedNodes'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/:sectionId',
    sValidator(
      'param',
      v.object({ sectionId: v.pipe(v.string(), v.metadata({ examples: ['nodes'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
