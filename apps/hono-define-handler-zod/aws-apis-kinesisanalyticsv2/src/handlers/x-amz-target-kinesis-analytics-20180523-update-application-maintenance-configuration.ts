import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration',
    postXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
