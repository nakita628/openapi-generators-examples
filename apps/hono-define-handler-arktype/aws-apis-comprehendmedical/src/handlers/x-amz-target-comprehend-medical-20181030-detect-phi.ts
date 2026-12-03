import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030DetectPHIHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030DetectPhiHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.DetectPHI',
  postXAmzTargetComprehendMedical20181030DetectPHIHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
