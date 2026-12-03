import { Hono } from 'hono'
import {
  adminHandler,
  apiKeysHandler,
  clustersHandler,
  defaultTemplatesHandler,
  eventsHandler,
  healthHandler,
  nodesHandler,
  sandboxesHandler,
  secretsHandler,
  snapshotsHandler,
  teamsHandler,
  templatesHandler,
  unstableHandler,
  v2Handler,
  v3Handler,
  volumesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', apiKeysHandler)
  .route('/', clustersHandler)
  .route('/', defaultTemplatesHandler)
  .route('/', eventsHandler)
  .route('/', healthHandler)
  .route('/', nodesHandler)
  .route('/', sandboxesHandler)
  .route('/', secretsHandler)
  .route('/', snapshotsHandler)
  .route('/', teamsHandler)
  .route('/', templatesHandler)
  .route('/', unstableHandler)
  .route('/', v2Handler)
  .route('/', v3Handler)
  .route('/', volumesHandler)

export default app
