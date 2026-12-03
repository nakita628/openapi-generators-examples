import { Hono } from 'hono'
import {
  earlyDayMotionHandler,
  earlyDayMotionsHandler,
  oralquestionsHandler,
  oralquestiontimesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', earlyDayMotionHandler)
  .route('/', earlyDayMotionsHandler)
  .route('/', oralquestionsHandler)
  .route('/', oralquestiontimesHandler)

export default app
