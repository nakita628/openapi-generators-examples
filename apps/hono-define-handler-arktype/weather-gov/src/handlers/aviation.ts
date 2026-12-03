import { Hono } from 'hono'
import {
  getAviationCwsusCwsuIdHandler,
  getAviationCwsusCwsuIdCwasHandler,
  getAviationCwsusCwsuIdCwasDateSequenceHandler,
  getAviationSigmetsHandler,
  getAviationSigmetsAtsuHandler,
  getAviationSigmetsAtsuDateHandler,
  getAviationSigmetsAtsuDateTimeHandler,
} from '../routes'

export const aviationHandler = new Hono()
  .get(
    '/aviation/cwsus/:cwsuId',
    getAviationCwsusCwsuIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aviation/cwsus/:cwsuId/cwas',
    getAviationCwsusCwsuIdCwasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aviation/cwsus/:cwsuId/cwas/:date/:sequence',
    getAviationCwsusCwsuIdCwasDateSequenceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aviation/sigmets',
    getAviationSigmetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aviation/sigmets/:atsu',
    getAviationSigmetsAtsuHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aviation/sigmets/:atsu/:date',
    getAviationSigmetsAtsuDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aviation/sigmets/:atsu/:date/:time',
    getAviationSigmetsAtsuDateTimeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
