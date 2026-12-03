import { Hono } from 'hono'
import {
  internalHandler,
  profilingGroupsHandler,
  profilingGroupsClientTokenHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', internalHandler)
  .route('/', profilingGroupsHandler)
  .route('/', profilingGroupsClientTokenHandler)
  .route('/', tagsHandler)

export default app
