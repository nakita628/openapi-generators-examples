import { Elysia } from 'elysia'
import { creatorRoles } from './modules/creatorRoles'
import { creators } from './modules/creators'
import { developers } from './modules/developers'
import { games } from './modules/games'
import { genres } from './modules/genres'
import { platforms } from './modules/platforms'
import { publishers } from './modules/publishers'
import { stores } from './modules/stores'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(creatorRoles)
  .use(creators)
  .use(developers)
  .use(games)
  .use(genres)
  .use(platforms)
  .use(publishers)
  .use(stores)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
