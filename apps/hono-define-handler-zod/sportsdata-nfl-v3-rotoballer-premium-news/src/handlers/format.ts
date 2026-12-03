import { Hono } from 'hono'
import {
  getFormatRotoBallerPremiumNewsHandler,
  getFormatRotoBallerPremiumNewsByDateDateHandler,
  getFormatRotoBallerPremiumNewsByPlayerIDPlayeridHandler,
  getFormatRotoBallerPremiumNewsByTeamTeamHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerPremiumNews',
    getFormatRotoBallerPremiumNewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/RotoBallerPremiumNewsByDate/:date',
    getFormatRotoBallerPremiumNewsByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/RotoBallerPremiumNewsByPlayerID/:playerid',
    getFormatRotoBallerPremiumNewsByPlayerIDPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/RotoBallerPremiumNewsByTeam/:team',
    getFormatRotoBallerPremiumNewsByTeamTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
