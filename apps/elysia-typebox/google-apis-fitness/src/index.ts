import { Elysia } from 'elysia'
import { datasources } from './modules/datasources'
import { datasetAggregate } from './modules/datasetAggregate'
import { sessions } from './modules/sessions'

export const app = new Elysia().use(datasources).use(datasetAggregate).use(sessions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
