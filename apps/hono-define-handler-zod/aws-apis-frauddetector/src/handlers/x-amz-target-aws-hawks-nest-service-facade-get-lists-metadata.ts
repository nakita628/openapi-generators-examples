import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetListsMetadataHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetListsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListsMetadata',
  postXAmzTargetAWSHawksNestServiceFacadeGetListsMetadataHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
