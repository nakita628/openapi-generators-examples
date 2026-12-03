import { Hono } from 'hono'
import {
  getActionGetSpotPlacementScoresHandler,
  postActionGetSpotPlacementScoresHandler,
} from '../routes'

export const actionGetSpotPlacementScoresHandler = new Hono()
  .get(
    '/#Action=GetSpotPlacementScores',
    getActionGetSpotPlacementScoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSpotPlacementScores',
    postActionGetSpotPlacementScoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
