import { Hono } from 'hono'
import { postXAmzTargetGameLiftListFleetsHandler } from '../routes'

export const xAmzTargetGameLiftListFleetsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListFleets',
  postXAmzTargetGameLiftListFleetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
