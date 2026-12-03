import { Elysia } from 'elysia'
import { activememberships } from './modules/activememberships'
import { areas } from './modules/areas'
import { canceledmemberships } from './modules/canceledmemberships'
import { competitiondetails } from './modules/competitiondetails'
import { competitionhierarchy } from './modules/competitionhierarchy'
import { competitions } from './modules/competitions'
import { gamesbydate } from './modules/gamesbydate'
import { historicalmemberships } from './modules/historicalmemberships'
import { historicalmembershipsbycompetition } from './modules/historicalmembershipsbycompetition'
import { historicalmembershipsbyteam } from './modules/historicalmembershipsbyteam'
import { membershipsbycompetition } from './modules/membershipsbycompetition'
import { membershipsbyteam } from './modules/membershipsbyteam'
import { player } from './modules/player'
import { players } from './modules/players'
import { playersbyteam } from './modules/playersbyteam'
import { recentlychangedmemberships } from './modules/recentlychangedmemberships'
import { schedule } from './modules/schedule'
import { seasonteams } from './modules/seasonteams'
import { standings } from './modules/standings'
import { teamgamestatsbydate } from './modules/teamgamestatsbydate'
import { teamseasonstats } from './modules/teamseasonstats'
import { teams } from './modules/teams'
import { upcomingschedulebyplayer } from './modules/upcomingschedulebyplayer'
import { venues } from './modules/venues'

export const app = new Elysia()
  .use(activememberships)
  .use(areas)
  .use(canceledmemberships)
  .use(competitiondetails)
  .use(competitionhierarchy)
  .use(competitions)
  .use(gamesbydate)
  .use(historicalmemberships)
  .use(historicalmembershipsbycompetition)
  .use(historicalmembershipsbyteam)
  .use(membershipsbycompetition)
  .use(membershipsbyteam)
  .use(player)
  .use(players)
  .use(playersbyteam)
  .use(recentlychangedmemberships)
  .use(schedule)
  .use(seasonteams)
  .use(standings)
  .use(teamgamestatsbydate)
  .use(teamseasonstats)
  .use(teams)
  .use(upcomingschedulebyplayer)
  .use(venues)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
