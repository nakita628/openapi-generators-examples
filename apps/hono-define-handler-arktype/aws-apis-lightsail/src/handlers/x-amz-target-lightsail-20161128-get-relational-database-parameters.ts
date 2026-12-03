import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseParametersHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseParametersHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters',
  postXAmzTargetLightsail20161128GetRelationalDatabaseParametersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
