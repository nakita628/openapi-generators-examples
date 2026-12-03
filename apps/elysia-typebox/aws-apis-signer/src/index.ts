import { Elysia } from 'elysia'
import { signingProfiles } from './modules/signingProfiles'
import { signingJobs } from './modules/signingJobs'
import { signingPlatforms } from './modules/signingPlatforms'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(signingProfiles)
  .use(signingJobs)
  .use(signingPlatforms)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
