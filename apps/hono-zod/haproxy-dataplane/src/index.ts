import { Hono } from 'hono'
import {
  rootHandler,
  healthHandler,
  infoHandler,
  serviceDiscoveryHandler,
  servicesHandler,
  specificationHandler,
  specificationOpenapiv3Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', healthHandler)
  .route('/', infoHandler)
  .route('/', serviceDiscoveryHandler)
  .route('/', servicesHandler)
  .route('/', specificationHandler)
  .route('/', specificationOpenapiv3Handler)

export default app
