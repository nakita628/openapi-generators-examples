import { Hono } from 'hono'
import {
  getKkidAllowanceHandler,
  postKkidAllowanceHandler,
  postKkidApnsHandler,
  getKkidChorelistHandler,
  putKkidChorelistHandler,
  postKkidChorelistHandler,
  deleteKkidChorelistHandler,
  postKkidMasteruserHandler,
  getKkidShareHandler,
  getKkidUserHandler,
  getKkidUserlistHandler,
  putKkidUserlistHandler,
  postKkidUserlistHandler,
  deleteKkidUserlistHandler,
  getKkidWishlistHandler,
  putKkidWishlistHandler,
  postKkidWishlistHandler,
  deleteKkidWishlistHandler,
} from '../routes'

export const kkidHandler = new Hono()
  .get(
    '/kkid/allowance',
    getKkidAllowanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kkid/allowance',
    postKkidAllowanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kkid/apns',
    postKkidApnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kkid/chorelist',
    getKkidChorelistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kkid/chorelist',
    putKkidChorelistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kkid/chorelist',
    postKkidChorelistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kkid/chorelist',
    deleteKkidChorelistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kkid/masteruser',
    postKkidMasteruserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kkid/share',
    getKkidShareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kkid/user',
    getKkidUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kkid/userlist',
    getKkidUserlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kkid/userlist',
    putKkidUserlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kkid/userlist',
    postKkidUserlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kkid/userlist',
    deleteKkidUserlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kkid/wishlist',
    getKkidWishlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kkid/wishlist',
    putKkidWishlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kkid/wishlist',
    postKkidWishlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kkid/wishlist',
    deleteKkidWishlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
