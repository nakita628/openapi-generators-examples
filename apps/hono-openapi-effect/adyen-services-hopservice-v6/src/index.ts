import { Hono } from 'hono'
import { getOnboardingUrlHandler, getPciQuestionnaireUrlHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getOnboardingUrlHandler).route('/', getPciQuestionnaireUrlHandler)

export default app
