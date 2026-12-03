import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource',
    postXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
