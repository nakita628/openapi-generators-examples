import { Hono } from 'hono'
import {
  getKeysHandler,
  postKeysHandler,
  getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705Handler,
  deleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bHandler,
  patchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddHandler,
} from '../routes'

export const keysHandler = new Hono()
  .get(
    '/keys',
    getKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/keys',
    postKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705',
    getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705Handler(
      async (c) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    deleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bHandler(
      async (c) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
    patchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
