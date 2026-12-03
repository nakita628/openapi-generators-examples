import { Hono } from 'hono'
import {
  getCardsHandler,
  postCardsHandler,
  getCardsCardIdHandler,
  deleteCardsCardIdHandler,
  patchCardsCardIdHandler,
  putCardsCardIdContactsHandler,
  putCardsCardIdReferencesHandler,
  postCardsCardIdFreezeHandler,
  postCardsCardIdUnfreezeHandler,
  postCardsCardIdLockHandler,
  postCardsCardIdUnlockHandler,
  getCardsCardIdSensitiveDetailsHandler,
} from '../routes'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    getCardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards',
    postCardsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:card_id',
    getCardsCardIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:card_id',
    deleteCardsCardIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cards/:card_id',
    patchCardsCardIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:card_id/contacts',
    putCardsCardIdContactsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:card_id/references',
    putCardsCardIdReferencesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:card_id/freeze',
    postCardsCardIdFreezeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:card_id/unfreeze',
    postCardsCardIdUnfreezeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:card_id/lock',
    postCardsCardIdLockHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:card_id/unlock',
    postCardsCardIdUnlockHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:card_id/sensitive-details',
    getCardsCardIdSensitiveDetailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
