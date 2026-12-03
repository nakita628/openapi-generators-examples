import { Elysia } from 'elysia'
import { root } from './modules/root'
import { cache } from './modules/cache'
import { collaborators } from './modules/collaborators'
import { environment } from './modules/environment'
import { file } from './modules/file'
import { noTagsSpec } from './modules/noTagsSpec'
import { outlineSchema } from './modules/outlineSchema'
import { permissionTypes } from './modules/permissionTypes'
import { sessions } from './modules/sessions'
import { views } from './modules/views'
import { analytics } from './modules/analytics'
import { events } from './modules/events'
import { messages } from './modules/messages'
import { outline } from './modules/outline'
import { publicModule } from './modules/public'
import { reveal } from './modules/reveal'
import { status } from './modules/status'

export const app = new Elysia()
  .use(root)
  .use(cache)
  .use(collaborators)
  .use(environment)
  .use(file)
  .use(noTagsSpec)
  .use(outlineSchema)
  .use(permissionTypes)
  .use(sessions)
  .use(views)
  .use(analytics)
  .use(events)
  .use(messages)
  .use(outline)
  .use(publicModule)
  .use(reveal)
  .use(status)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
