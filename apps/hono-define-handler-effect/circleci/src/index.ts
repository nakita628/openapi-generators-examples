import { Hono } from 'hono'
import {
  contextHandler,
  deployHandler,
  insightsHandler,
  jobsHandler,
  meHandler,
  orgHandler,
  organizationHandler,
  organizationsHandler,
  otelHandler,
  ownerHandler,
  pipelineHandler,
  projectHandler,
  projectsHandler,
  scheduleHandler,
  userHandler,
  webhookHandler,
  workflowHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', contextHandler)
  .route('/', deployHandler)
  .route('/', insightsHandler)
  .route('/', jobsHandler)
  .route('/', meHandler)
  .route('/', orgHandler)
  .route('/', organizationHandler)
  .route('/', organizationsHandler)
  .route('/', otelHandler)
  .route('/', ownerHandler)
  .route('/', pipelineHandler)
  .route('/', projectHandler)
  .route('/', projectsHandler)
  .route('/', scheduleHandler)
  .route('/', userHandler)
  .route('/', webhookHandler)
  .route('/', workflowHandler)

export default app
