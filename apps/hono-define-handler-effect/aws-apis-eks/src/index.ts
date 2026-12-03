import { Hono } from 'hono'
import {
  addonsHandler,
  clusterRegistrationsHandler,
  clustersHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', addonsHandler)
  .route('/', clusterRegistrationsHandler)
  .route('/', clustersHandler)
  .route('/', tagsHandler)

export default app
