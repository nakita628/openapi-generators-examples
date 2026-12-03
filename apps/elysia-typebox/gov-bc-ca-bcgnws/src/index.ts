import { Elysia } from 'elysia'
import { featurecategories } from './modules/featurecategories'
import { featureclasses } from './modules/featureclasses'
import { featuretypes } from './modules/featuretypes'
import { features } from './modules/features'
import { nameauthorities } from './modules/nameauthorities'
import { names } from './modules/names'

export const app = new Elysia()
  .use(featurecategories)
  .use(featureclasses)
  .use(featuretypes)
  .use(features)
  .use(nameauthorities)
  .use(names)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
