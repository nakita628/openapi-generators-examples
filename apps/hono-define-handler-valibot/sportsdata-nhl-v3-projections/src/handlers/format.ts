import { Hono } from 'hono'
import {
  getFormatDfsSlatesByDateDateHandler,
  getFormatInjuredPlayersHandler,
  getFormatPlayerGameProjectionStatsByDateDateHandler,
  getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler,
  getFormatStartingGoaltendersByDateDateHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlatesByDate/:date',
    getFormatDfsSlatesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/InjuredPlayers',
    getFormatInjuredPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    getFormatPlayerGameProjectionStatsByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/StartingGoaltendersByDate/:date',
    getFormatStartingGoaltendersByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
