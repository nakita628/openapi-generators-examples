import { Hono } from 'hono'
import { postV1GetIceServerConfigHandler, postV1SendAlexaOfferToMasterHandler } from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/get-ice-server-config',
    postV1GetIceServerConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/send-alexa-offer-to-master',
    postV1SendAlexaOfferToMasterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
