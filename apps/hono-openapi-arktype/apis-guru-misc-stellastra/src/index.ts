import { Hono } from 'hono'
import { postReviewHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', postReviewHandler)

export default app
