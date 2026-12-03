import { Elysia } from 'elysia'
import { personalizeRanking } from './modules/personalizeRanking'
import { recommendations } from './modules/recommendations'

export const app = new Elysia().use(personalizeRanking).use(recommendations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
