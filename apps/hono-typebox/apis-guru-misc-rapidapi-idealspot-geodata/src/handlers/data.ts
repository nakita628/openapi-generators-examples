import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dataHandler = new Hono()
  .get(
    '/data/insights',
    tbValidator(
      'header',
      Type.Object({ 'x-rapidapi-key': Type.String(), 'x-rapidapi-host': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:',
    tbValidator('param', Type.Object({ 'insight_id:': Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-rapidapi-key': Type.String(), 'x-rapidapi-host': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:/query',
    tbValidator('param', Type.Object({ 'insight_id:': Type.String() })),
    tbValidator('query', Type.Object({ version: Type.String(), 'location[]': Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-rapidapi-key': Type.String(), 'x-rapidapi-host': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
