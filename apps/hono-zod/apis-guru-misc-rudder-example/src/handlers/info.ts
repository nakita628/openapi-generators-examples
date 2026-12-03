import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/info/details/:endpointName',
    sValidator(
      'param',
      z.object({ endpointName: z.string().meta({ examples: ['listAcceptedNodes'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/:sectionId',
    sValidator('param', z.object({ sectionId: z.string().meta({ examples: ['nodes'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
