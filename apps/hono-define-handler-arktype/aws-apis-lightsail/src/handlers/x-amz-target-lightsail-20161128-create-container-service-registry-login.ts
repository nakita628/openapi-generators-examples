import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateContainerServiceRegistryLoginHandler =
  new Hono().post(
    '/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin',
    postXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
