import { Elysia } from 'elysia'
import { activities } from './modules/activities'
import { comments } from './modules/comments'
import { people } from './modules/people'

export const app = new Elysia().use(activities).use(comments).use(people)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
