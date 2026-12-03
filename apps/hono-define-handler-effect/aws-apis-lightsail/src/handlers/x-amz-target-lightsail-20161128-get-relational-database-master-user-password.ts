import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordHandler =
  new Hono().post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword',
    postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
