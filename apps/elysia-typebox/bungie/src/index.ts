import { Elysia } from 'elysia'
import { app as appModule } from './modules/app'
import { user } from './modules/user'
import { content } from './modules/content'
import { forum } from './modules/forum'
import { groupv2 } from './modules/groupv2'
import { tokens } from './modules/tokens'
import { destiny2 } from './modules/destiny2'
import { communitycontent } from './modules/communitycontent'
import { trending } from './modules/trending'
import { fireteam } from './modules/fireteam'
import { social } from './modules/social'
import { getavailablelocales } from './modules/getavailablelocales'
import { settings } from './modules/settings'
import { usersystemoverrides } from './modules/usersystemoverrides'
import { globalalerts } from './modules/globalalerts'

export const app = new Elysia()
  .use(appModule)
  .use(user)
  .use(content)
  .use(forum)
  .use(groupv2)
  .use(tokens)
  .use(destiny2)
  .use(communitycontent)
  .use(trending)
  .use(fireteam)
  .use(social)
  .use(getavailablelocales)
  .use(settings)
  .use(usersystemoverrides)
  .use(globalalerts)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
