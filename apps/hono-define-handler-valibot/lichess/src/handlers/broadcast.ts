import { Hono } from 'hono'
import {
  postBroadcastNewHandler,
  getBroadcastBroadcastTournamentIdPlayersHandler,
  getBroadcastBroadcastTournamentIdPlayersPlayerIdHandler,
  getBroadcastBroadcastTournamentIdTeamsStandingsHandler,
  postBroadcastBroadcastTournamentIdEditHandler,
  postBroadcastBroadcastTournamentIdNewHandler,
  postBroadcastRoundBroadcastRoundIdEditHandler,
} from '../routes'

export const broadcastHandler = new Hono()
  .post(
    '/broadcast/new',
    postBroadcastNewHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/broadcast/:broadcastTournamentId/players',
    getBroadcastBroadcastTournamentIdPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/broadcast/:broadcastTournamentId/players/:playerId',
    getBroadcastBroadcastTournamentIdPlayersPlayerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/broadcast/:broadcastTournamentId/teams/standings',
    getBroadcastBroadcastTournamentIdTeamsStandingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/broadcast/:broadcastTournamentId/edit',
    postBroadcastBroadcastTournamentIdEditHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/broadcast/:broadcastTournamentId/new',
    postBroadcastBroadcastTournamentIdNewHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/broadcast/round/:broadcastRoundId/edit',
    postBroadcastRoundBroadcastRoundIdEditHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
