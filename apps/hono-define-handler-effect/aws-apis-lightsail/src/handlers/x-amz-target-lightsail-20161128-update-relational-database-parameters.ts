import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateRelationalDatabaseParametersHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters',
  postXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
