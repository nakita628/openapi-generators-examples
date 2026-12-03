import { Elysia } from 'elysia'
import { food } from './modules/food'
import { mealplanner } from './modules/mealplanner'
import { recipes } from './modules/recipes'
import { users } from './modules/users'

export const app = new Elysia().use(food).use(mealplanner).use(recipes).use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
