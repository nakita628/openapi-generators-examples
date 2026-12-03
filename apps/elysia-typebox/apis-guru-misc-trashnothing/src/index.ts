import { Elysia } from 'elysia'
import { conversations } from './modules/conversations'
import { feedback } from './modules/feedback'
import { groups } from './modules/groups'
import { photos } from './modules/photos'
import { posts } from './modules/posts'
import { stories } from './modules/stories'
import { users } from './modules/users'

export const app = new Elysia()
  .use(conversations)
  .use(feedback)
  .use(groups)
  .use(photos)
  .use(posts)
  .use(stories)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
