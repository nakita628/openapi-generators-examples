import { Hono } from 'hono'
import { postXAmzTargetComprehendMedical20181030InferICD10CMHandler } from '../routes'

export const xAmzTargetComprehendMedical20181030InferIcd10CmHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM',
  postXAmzTargetComprehendMedical20181030InferICD10CMHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
