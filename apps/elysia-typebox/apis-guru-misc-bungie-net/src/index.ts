import { Elysia } from 'elysia'
import { app as appModule } from './modules/app'
import { communitycontent } from './modules/communitycontent'
import { content } from './modules/content'
import { destiny2 } from './modules/destiny2'
import { fireteam } from './modules/fireteam'
import { forum } from './modules/forum'
import { getavailablelocales } from './modules/getavailablelocales'
import { globalalerts } from './modules/globalalerts'
import { groupv2 } from './modules/groupv2'
import { settings } from './modules/settings'
import { social } from './modules/social'
import { tokens } from './modules/tokens'
import { trending } from './modules/trending'
import { user } from './modules/user'
import { usersystemoverrides } from './modules/usersystemoverrides'

export const app = new Elysia()
  .use(appModule)
  .use(communitycontent)
  .use(content)
  .use(destiny2)
  .use(fireteam)
  .use(forum)
  .use(getavailablelocales)
  .use(globalalerts)
  .use(groupv2)
  .use(settings)
  .use(social)
  .use(tokens)
  .use(trending)
  .use(user)
  .use(usersystemoverrides)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
