import { Hono } from 'hono'
import {
  rootHandler,
  categoriesHandler,
  channelsHandler,
  contentratingsHandler,
  creativecommonsHandler,
  groupsHandler,
  languagesHandler,
  meHandler,
  oauthHandler,
  ondemandHandler,
  tagsHandler,
  tokensHandler,
  usersHandler,
  videosHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', categoriesHandler)
  .route('/', channelsHandler)
  .route('/', contentratingsHandler)
  .route('/', creativecommonsHandler)
  .route('/', groupsHandler)
  .route('/', languagesHandler)
  .route('/', meHandler)
  .route('/', oauthHandler)
  .route('/', ondemandHandler)
  .route('/', tagsHandler)
  .route('/', tokensHandler)
  .route('/', usersHandler)
  .route('/', videosHandler)

export default app
