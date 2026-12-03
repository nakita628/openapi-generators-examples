import { Hono } from 'hono'
import {
  signingJobsHandler,
  signingPlatformsHandler,
  signingProfilesHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', signingJobsHandler)
  .route('/', signingPlatformsHandler)
  .route('/', signingProfilesHandler)
  .route('/', tagsHandler)

export default app
