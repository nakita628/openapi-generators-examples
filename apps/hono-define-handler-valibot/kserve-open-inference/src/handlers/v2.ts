import { Hono } from 'hono'
import {
  getV2HealthLiveHandler,
  getV2HealthReadyHandler,
  getV2ModelsMODELNAMEVersionsMODELVERSIONReadyHandler,
  getV2IndexHandler,
  getV2ModelsMODELNAMEVersionsMODELVERSIONHandler,
  postV2ModelsMODELNAMEVersionsMODELVERSIONInferHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/health/live',
    getV2HealthLiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/health/ready',
    getV2HealthReadyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/ready',
    getV2ModelsMODELNAMEVersionsMODELVERSIONReadyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/',
    getV2IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION',
    getV2ModelsMODELNAMEVersionsMODELVERSIONHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/infer',
    postV2ModelsMODELNAMEVersionsMODELVERSIONInferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
