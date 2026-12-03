import { Hono } from 'hono'
import {
  projectsHandler,
  resourceGetIamPolicyHandler,
  resourceSetIamPolicyHandler,
  resourceTestIamPermissionsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', projectsHandler)
  .route('/', resourceGetIamPolicyHandler)
  .route('/', resourceSetIamPolicyHandler)
  .route('/', resourceTestIamPermissionsHandler)

export default app
