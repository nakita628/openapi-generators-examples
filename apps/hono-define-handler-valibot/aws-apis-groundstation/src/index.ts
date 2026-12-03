import { Hono } from 'hono'
import {
  agentHandler,
  configHandler,
  contactHandler,
  contactsHandler,
  dataflowEndpointGroupHandler,
  ephemeridesHandler,
  ephemerisHandler,
  groundstationHandler,
  minuteUsageHandler,
  missionprofileHandler,
  satelliteHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', agentHandler)
  .route('/', configHandler)
  .route('/', contactHandler)
  .route('/', contactsHandler)
  .route('/', dataflowEndpointGroupHandler)
  .route('/', ephemeridesHandler)
  .route('/', ephemerisHandler)
  .route('/', groundstationHandler)
  .route('/', minuteUsageHandler)
  .route('/', missionprofileHandler)
  .route('/', satelliteHandler)
  .route('/', tagsHandler)

export default app
