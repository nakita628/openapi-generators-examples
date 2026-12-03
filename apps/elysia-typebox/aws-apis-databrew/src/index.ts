import { Elysia } from 'elysia'
import { recipes } from './modules/recipes'
import { datasets } from './modules/datasets'
import { profilejobs } from './modules/profilejobs'
import { projects } from './modules/projects'
import { recipejobs } from './modules/recipejobs'
import { rulesets } from './modules/rulesets'
import { schedules } from './modules/schedules'
import { jobs } from './modules/jobs'
import { recipeversionsName } from './modules/recipeversionsName'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(recipes)
  .use(datasets)
  .use(profilejobs)
  .use(projects)
  .use(recipejobs)
  .use(rulesets)
  .use(schedules)
  .use(jobs)
  .use(recipeversionsName)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
