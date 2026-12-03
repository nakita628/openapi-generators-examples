import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const walletHandler = new Hono()
  .get('/wallet', (c) => { throw new Error('Not implemented') })
  .post('/wallet', (c) => { throw new Error('Not implemented') })
  .options('/wallet', (c) => { throw new Error('Not implemented') })
  .get('/wallet/account', (c) => { throw new Error('Not implemented') })
  .post('/wallet/account', (c) => { throw new Error('Not implemented') })
  .options('/wallet/account', (c) => { throw new Error('Not implemented') })
  .get('/wallet/account/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/wallet/account/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/account/:id/contract',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/account/:id/erc20',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/account/:id/pay',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/wallet/account/:id/pay',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
