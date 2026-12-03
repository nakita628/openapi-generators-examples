import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob',
  postXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
