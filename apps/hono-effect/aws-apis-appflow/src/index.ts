import { Hono } from 'hono'
import {
  createConnectorProfileHandler,
  createFlowHandler,
  deleteConnectorProfileHandler,
  deleteFlowHandler,
  describeConnectorHandler,
  describeConnectorEntityHandler,
  describeConnectorProfilesHandler,
  describeConnectorsHandler,
  describeFlowHandler,
  describeFlowExecutionRecordsHandler,
  listConnectorEntitiesHandler,
  listConnectorsHandler,
  listFlowsHandler,
  registerConnectorHandler,
  startFlowHandler,
  stopFlowHandler,
  tagsHandler,
  unregisterConnectorHandler,
  updateConnectorProfileHandler,
  updateConnectorRegistrationHandler,
  updateFlowHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', createConnectorProfileHandler)
  .route('/', createFlowHandler)
  .route('/', deleteConnectorProfileHandler)
  .route('/', deleteFlowHandler)
  .route('/', describeConnectorHandler)
  .route('/', describeConnectorEntityHandler)
  .route('/', describeConnectorProfilesHandler)
  .route('/', describeConnectorsHandler)
  .route('/', describeFlowHandler)
  .route('/', describeFlowExecutionRecordsHandler)
  .route('/', listConnectorEntitiesHandler)
  .route('/', listConnectorsHandler)
  .route('/', listFlowsHandler)
  .route('/', registerConnectorHandler)
  .route('/', startFlowHandler)
  .route('/', stopFlowHandler)
  .route('/', tagsHandler)
  .route('/', unregisterConnectorHandler)
  .route('/', updateConnectorProfileHandler)
  .route('/', updateConnectorRegistrationHandler)
  .route('/', updateFlowHandler)

export default app
