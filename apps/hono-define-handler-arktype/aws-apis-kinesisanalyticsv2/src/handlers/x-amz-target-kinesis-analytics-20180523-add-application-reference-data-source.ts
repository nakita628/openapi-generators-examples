import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource',
    postXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
