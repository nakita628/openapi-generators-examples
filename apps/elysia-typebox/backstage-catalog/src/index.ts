import { Elysia } from 'elysia'
import { refresh } from './modules/refresh'
import { entities } from './modules/entities'
import { entityFacets } from './modules/entityFacets'
import { locations } from './modules/locations'
import { analyzeLocation } from './modules/analyzeLocation'
import { validateEntity } from './modules/validateEntity'

export const app = new Elysia()
  .use(refresh)
  .use(entities)
  .use(entityFacets)
  .use(locations)
  .use(analyzeLocation)
  .use(validateEntity)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
