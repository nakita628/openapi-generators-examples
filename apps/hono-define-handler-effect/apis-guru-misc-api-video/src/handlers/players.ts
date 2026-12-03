import { Hono } from 'hono'
import {
  getPlayersHandler,
  postPlayersHandler,
  getPlayersPlayerIdHandler,
  deletePlayersPlayerIdHandler,
  patchPlayersPlayerIdHandler,
  postPlayersPlayerIdLogoHandler,
  deletePlayersPlayerIdLogoHandler,
} from '../routes'

export const playersHandler = new Hono()
  .get(
    '/players',
    getPlayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/players',
    postPlayersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:playerId',
    getPlayersPlayerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/players/:playerId',
    deletePlayersPlayerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/players/:playerId',
    patchPlayersPlayerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/players/:playerId/logo',
    postPlayersPlayerIdLogoHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/players/:playerId/logo',
    deletePlayersPlayerIdLogoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
