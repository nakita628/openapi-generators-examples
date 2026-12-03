import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/info/details/:endpointName',
    tbValidator(
      'param',
      Type.Object({ endpointName: Type.String({ examples: ['listAcceptedNodes'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/:sectionId',
    tbValidator('param', Type.Object({ sectionId: Type.String({ examples: ['nodes'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
