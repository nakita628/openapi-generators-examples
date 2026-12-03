import { Elysia } from 'elysia'
import { api } from './modules/api'
import { game } from './modules/game'
import { bookmark } from './modules/bookmark'
import { broadcast } from './modules/broadcast'
import { team } from './modules/team'
import { inbox } from './modules/inbox'
import { oauth } from './modules/oauth'
import { masters } from './modules/masters'
import { lichess } from './modules/lichess'
import { player } from './modules/player'
import { standard } from './modules/standard'
import { atomic } from './modules/atomic'
import { antichess } from './modules/antichess'

export const app = new Elysia()
  .use(api)
  .use(game)
  .use(bookmark)
  .use(broadcast)
  .use(team)
  .use(inbox)
  .use(oauth)
  .use(masters)
  .use(lichess)
  .use(player)
  .use(standard)
  .use(atomic)
  .use(antichess)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
