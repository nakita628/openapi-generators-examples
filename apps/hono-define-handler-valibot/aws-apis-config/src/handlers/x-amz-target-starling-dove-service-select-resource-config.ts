import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceSelectResourceConfigHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceSelectResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.SelectResourceConfig',
  postXAmzTargetStarlingDoveServiceSelectResourceConfigHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
