import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource',
    postXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
