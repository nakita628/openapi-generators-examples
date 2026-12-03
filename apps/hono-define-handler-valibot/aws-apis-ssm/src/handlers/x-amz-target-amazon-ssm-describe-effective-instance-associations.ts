import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeEffectiveInstanceAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
  postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
