import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030InferRxNormHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030InferRxNormHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm',
  postXAmzTargetComprehendMedical20181030InferRxNormHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
