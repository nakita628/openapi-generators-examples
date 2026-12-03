import { Hono } from 'hono'
import {
  accessTokenHandler,
  accountHandler,
  billingGroupHandler,
  cardHandler,
  cloudsHandler,
  invoicesHandler,
  meHandler,
  mysqlHandler,
  organizationHandler,
  organizationsHandler,
  pgHandler,
  projectHandler,
  serviceTypesHandler,
  serviceVersionsHandler,
  tenantsHandler,
  userHandler,
  userauthHandler,
  userinfoHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accessTokenHandler)
  .route('/', accountHandler)
  .route('/', billingGroupHandler)
  .route('/', cardHandler)
  .route('/', cloudsHandler)
  .route('/', invoicesHandler)
  .route('/', meHandler)
  .route('/', mysqlHandler)
  .route('/', organizationHandler)
  .route('/', organizationsHandler)
  .route('/', pgHandler)
  .route('/', projectHandler)
  .route('/', serviceTypesHandler)
  .route('/', serviceVersionsHandler)
  .route('/', tenantsHandler)
  .route('/', userHandler)
  .route('/', userauthHandler)
  .route('/', userinfoHandler)

export default app
