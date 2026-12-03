import { Hono } from 'hono'
import {
  credentialsHandler,
  datasetsHandler,
  datasetsv2Handler,
  permissionGroupHandler,
  permissionGroupMaxResultsHandler,
  userHandler,
  userMaxResultsHandler,
  workingLocationV1Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', credentialsHandler)
  .route('/', datasetsHandler)
  .route('/', datasetsv2Handler)
  .route('/', permissionGroupHandler)
  .route('/', permissionGroupMaxResultsHandler)
  .route('/', userHandler)
  .route('/', userMaxResultsHandler)
  .route('/', workingLocationV1Handler)

export default app
