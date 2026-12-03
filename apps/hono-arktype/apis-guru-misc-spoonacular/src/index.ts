import { Hono } from 'hono'
import { foodHandler, mealplannerHandler, recipesHandler, usersHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', foodHandler)
  .route('/', mealplannerHandler)
  .route('/', recipesHandler)
  .route('/', usersHandler)

export default app
