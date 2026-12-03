import { Hono } from 'hono'
import {
  getFormatDfsSlatesByDateDateHandler,
  getFormatInjuredPlayersCompetitionHandler,
  getFormatPlayerGameProjectionStatsByCompetitionCompetitionDateHandler,
  getFormatPlayerGameProjectionStatsByDateDateHandler,
  getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler,
  getFormatUpcomingDfsSlatesByCompetitionCompetitionIdHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlatesByDate/:date',
    getFormatDfsSlatesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/InjuredPlayers/:competition',
    getFormatInjuredPlayersCompetitionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayerGameProjectionStatsByCompetition/:competition/:date',
    getFormatPlayerGameProjectionStatsByCompetitionCompetitionDateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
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
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    getFormatUpcomingDfsSlatesByCompetitionCompetitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
