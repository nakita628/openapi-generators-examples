import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const erc20Handler = new Hono()
  .get('/erc20', (c) => { throw new Error('Not implemented') })
  .post('/erc20', (c) => { throw new Error('Not implemented') })
  .options('/erc20', (c) => { throw new Error('Not implemented') })
  .get('/erc20/:address', tbValidator('param', Type.Object({ address: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/erc20/:address', tbValidator('param', Type.Object({ address: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/erc20/:address',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
