import { Hono } from 'hono'
import {
  acceptDisputeHandler,
  defendDisputeHandler,
  deleteDisputeDefenseDocumentHandler,
  retrieveApplicableDefenseReasonsHandler,
  supplyDefenseDocumentHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', acceptDisputeHandler)
  .route('/', defendDisputeHandler)
  .route('/', deleteDisputeDefenseDocumentHandler)
  .route('/', retrieveApplicableDefenseReasonsHandler)
  .route('/', supplyDefenseDocumentHandler)

export default app
