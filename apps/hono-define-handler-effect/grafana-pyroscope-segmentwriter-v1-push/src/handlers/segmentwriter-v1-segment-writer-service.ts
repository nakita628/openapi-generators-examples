import { Hono } from 'hono'
import { postSegmentwriterV1SegmentWriterServicePushHandler } from '../routes'

export const segmentwriterV1SegmentWriterServiceHandler = new Hono().post(
  '/segmentwriter.v1.SegmentWriterService/Push',
  postSegmentwriterV1SegmentWriterServicePushHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
