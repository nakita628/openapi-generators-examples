import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030InferSNOMEDCTHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030InferSnomedctHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT',
  postXAmzTargetComprehendMedical20181030InferSNOMEDCTHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
