import { Hono } from 'hono'
import { segmentwriterV1SegmentWriterServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', segmentwriterV1SegmentWriterServiceHandler)

export default app
