import { Hono } from 'hono'
import {
  aiGatewayHandler,
  aliasesHandler,
  apiKeysHandler,
  domainsHandler,
  projectsHandler,
  speedInsightsHandler,
  storageHandler,
  v1Handler,
  v10Handler,
  v11Handler,
  v12Handler,
  v13Handler,
  v2Handler,
  v3Handler,
  v4Handler,
  v5Handler,
  v6Handler,
  v7Handler,
  v8Handler,
  v9Handler,
  webHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', aiGatewayHandler)
  .route('/', aliasesHandler)
  .route('/', apiKeysHandler)
  .route('/', domainsHandler)
  .route('/', projectsHandler)
  .route('/', speedInsightsHandler)
  .route('/', storageHandler)
  .route('/', v1Handler)
  .route('/', v10Handler)
  .route('/', v11Handler)
  .route('/', v12Handler)
  .route('/', v13Handler)
  .route('/', v2Handler)
  .route('/', v3Handler)
  .route('/', v4Handler)
  .route('/', v5Handler)
  .route('/', v6Handler)
  .route('/', v7Handler)
  .route('/', v8Handler)
  .route('/', v9Handler)
  .route('/', webHandler)

export default app
