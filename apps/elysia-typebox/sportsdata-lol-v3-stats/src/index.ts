import { Elysia } from 'elysia'
import { activememberships } from './modules/activememberships'
import { areas } from './modules/areas'
import { boxscore } from './modules/boxscore'
import { boxscores } from './modules/boxscores'
import { champions } from './modules/champions'
import { competitiondetails } from './modules/competitiondetails'
import { competitions } from './modules/competitions'
import { gamesbydate } from './modules/gamesbydate'
import { historicalmemberships } from './modules/historicalmemberships'
import { historicalmembershipsbyteam } from './modules/historicalmembershipsbyteam'
import { items } from './modules/items'
import { membershipsbyteam } from './modules/membershipsbyteam'
import { player } from './modules/player'
import { players } from './modules/players'
import { playersbyteam } from './modules/playersbyteam'
import { schedule } from './modules/schedule'
import { seasonteams } from './modules/seasonteams'
import { spells } from './modules/spells'
import { standings } from './modules/standings'
import { teams } from './modules/teams'
import { venues } from './modules/venues'

export const app = new Elysia()
  .use(activememberships)
  .use(areas)
  .use(boxscore)
  .use(boxscores)
  .use(champions)
  .use(competitiondetails)
  .use(competitions)
  .use(gamesbydate)
  .use(historicalmemberships)
  .use(historicalmembershipsbyteam)
  .use(items)
  .use(membershipsbyteam)
  .use(player)
  .use(players)
  .use(playersbyteam)
  .use(schedule)
  .use(seasonteams)
  .use(spells)
  .use(standings)
  .use(teams)
  .use(venues)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
