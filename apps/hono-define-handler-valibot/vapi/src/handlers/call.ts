import { Hono } from 'hono'
import {
  getCallHandler,
  postCallHandler,
  getCallIdHandler,
  deleteCallIdHandler,
  patchCallIdHandler,
  getCallIdMonoRecordingHandler,
  getCallIdStereoRecordingHandler,
  getCallIdVideoRecordingHandler,
  getCallIdCustomerRecordingHandler,
  getCallIdAssistantRecordingHandler,
  getCallIdPcapHandler,
  getCallIdCallLogsHandler,
} from '../routes'

export const callHandler = new Hono()
  .get(
    '/call',
    getCallHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/call',
    postCallHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/call/:id',
    getCallIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/call/:id',
    deleteCallIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/call/:id',
    patchCallIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/call/:id/mono-recording',
    getCallIdMonoRecordingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/call/:id/stereo-recording',
    getCallIdStereoRecordingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/call/:id/video-recording',
    getCallIdVideoRecordingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/call/:id/customer-recording',
    getCallIdCustomerRecordingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/call/:id/assistant-recording',
    getCallIdAssistantRecordingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/call/:id/pcap',
    getCallIdPcapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/call/:id/call-logs',
    getCallIdCallLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
