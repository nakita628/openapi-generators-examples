import { Hono } from 'hono'
import { postXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationHandler } from '../routes'

export const xAmzTargetResourceGroupsTaggingApi20170126StartReportCreationHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
  postXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
