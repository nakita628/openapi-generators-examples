import { Hono } from 'hono'
import { postXAmzTargetGameLiftStartMatchBackfillHandler } from '../routes'

export const xAmzTargetGameLiftStartMatchBackfillHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StartMatchBackfill',
  postXAmzTargetGameLiftStartMatchBackfillHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
