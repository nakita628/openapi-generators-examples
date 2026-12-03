import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030DescribeIcd10CmInferenceJobHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob',
    postXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
