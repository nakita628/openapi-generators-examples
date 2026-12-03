import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030DescribeSnomedctInferenceJobHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob',
    postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
