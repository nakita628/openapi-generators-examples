import { Hono } from 'hono'
import {
  graphqlHandler,
  openapiJsonHandler,
  serviceCredentialTypesHandler,
  serviceCredentialsHandler,
  serviceInstancesHandler,
  serviceInventoriesHandler,
  serviceOfferingNodesHandler,
  serviceOfferingsHandler,
  servicePlansHandler,
  sourcesHandler,
  tagsHandler,
  tasksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', graphqlHandler)
  .route('/', openapiJsonHandler)
  .route('/', serviceCredentialTypesHandler)
  .route('/', serviceCredentialsHandler)
  .route('/', serviceInstancesHandler)
  .route('/', serviceInventoriesHandler)
  .route('/', serviceOfferingNodesHandler)
  .route('/', serviceOfferingsHandler)
  .route('/', servicePlansHandler)
  .route('/', sourcesHandler)
  .route('/', tagsHandler)
  .route('/', tasksHandler)

export default app
