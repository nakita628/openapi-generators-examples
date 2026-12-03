import { Elysia } from 'elysia'
import { directories } from './modules/directories'
import { distributions } from './modules/distributions'
import { eventsubscriptions } from './modules/eventsubscriptions'
import { surveyDefinitions } from './modules/surveyDefinitions'

export const app = new Elysia()
  .use(directories)
  .use(distributions)
  .use(eventsubscriptions)
  .use(surveyDefinitions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
