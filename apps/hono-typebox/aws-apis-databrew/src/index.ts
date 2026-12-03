import { Hono } from 'hono'
import {
  datasetsHandler,
  jobsHandler,
  profileJobsHandler,
  projectsHandler,
  recipeJobsHandler,
  recipeVersionsNameHandler,
  recipesHandler,
  rulesetsHandler,
  schedulesHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', datasetsHandler)
  .route('/', jobsHandler)
  .route('/', profileJobsHandler)
  .route('/', projectsHandler)
  .route('/', recipeJobsHandler)
  .route('/', recipeVersionsNameHandler)
  .route('/', recipesHandler)
  .route('/', rulesetsHandler)
  .route('/', schedulesHandler)
  .route('/', tagsHandler)

export default app
