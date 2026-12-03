import { Hono } from 'hono'
import {
  deviceHandler,
  devicesHandler,
  jobHandler,
  jobsHandler,
  quantumTaskHandler,
  quantumTasksHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', deviceHandler)
  .route('/', devicesHandler)
  .route('/', jobHandler)
  .route('/', jobsHandler)
  .route('/', quantumTaskHandler)
  .route('/', quantumTasksHandler)
  .route('/', tagsHandler)

export default app
