import { Hono } from 'hono'
import {
  collectionHandler,
  collectionsHandler,
  grocerylistHandler,
  imageHandler,
  meHandler,
  recipeHandler,
  recipesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', collectionHandler)
  .route('/', collectionsHandler)
  .route('/', grocerylistHandler)
  .route('/', imageHandler)
  .route('/', meHandler)
  .route('/', recipeHandler)
  .route('/', recipesHandler)

export default app
