import { Elysia } from 'elysia'
import { things } from './modules/things'
import { retainedmessage } from './modules/retainedmessage'
import { api } from './modules/api'
import { topics } from './modules/topics'

export const app = new Elysia().use(things).use(retainedmessage).use(api).use(topics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
