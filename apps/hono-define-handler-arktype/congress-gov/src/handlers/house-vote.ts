import { Hono } from 'hono'
import {
  getHouseVoteHandler,
  getHouseVoteCongressHandler,
  getHouseVoteCongressSessionHandler,
  getHouseVoteCongressSessionVoteNumberHandler,
  getHouseVoteCongressSessionVoteNumberMembersHandler,
} from '../routes'

export const houseVoteHandler = new Hono()
  .get(
    '/house-vote',
    getHouseVoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/house-vote/:congress',
    getHouseVoteCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/house-vote/:congress/:session',
    getHouseVoteCongressSessionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/house-vote/:congress/:session/:voteNumber',
    getHouseVoteCongressSessionVoteNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/house-vote/:congress/:session/:voteNumber/members',
    getHouseVoteCongressSessionVoteNumberMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
