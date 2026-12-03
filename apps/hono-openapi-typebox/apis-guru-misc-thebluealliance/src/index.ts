import { Hono } from 'hono'
import {
  districtHandler,
  districtsHandler,
  eventHandler,
  eventsHandler,
  matchHandler,
  statusHandler,
  teamHandler,
  teamsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', districtHandler)
  .route('/', districtsHandler)
  .route('/', eventHandler)
  .route('/', eventsHandler)
  .route('/', matchHandler)
  .route('/', statusHandler)
  .route('/', teamHandler)
  .route('/', teamsHandler)

export default app
