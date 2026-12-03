import { Hono } from 'hono'
import {
  postV1beta1TextSynthesizeHandler,
  getV1beta1VoicesHandler,
  getV1beta1NameHandler,
  getV1beta1NameOperationsHandler,
  postV1beta1ParentSynthesizeLongAudioHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/text:synthesize',
    postV1beta1TextSynthesizeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/voices',
    getV1beta1VoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/operations',
    getV1beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent:synthesizeLongAudio',
    postV1beta1ParentSynthesizeLongAudioHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
