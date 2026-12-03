import { Elysia } from 'elysia'
import { activememberships } from './modules/activememberships'
import { areas } from './modules/areas'
import { boxscore } from './modules/boxscore'
import { boxscores } from './modules/boxscores'
import { boxscoresbycompetition } from './modules/boxscoresbycompetition'
import { boxscoresdelta } from './modules/boxscoresdelta'
import { boxscoresdeltabycompetition } from './modules/boxscoresdeltabycompetition'
import { competitiondetails } from './modules/competitiondetails'
import { competitionhierarchy } from './modules/competitionhierarchy'
import { competitions } from './modules/competitions'
import { dfsslatesbydate } from './modules/dfsslatesbydate'
import { gamesbydate } from './modules/gamesbydate'
import { historicalmemberships } from './modules/historicalmemberships'
import { historicalmembershipsbycompetition } from './modules/historicalmembershipsbycompetition'
import { historicalmembershipsbyteam } from './modules/historicalmembershipsbyteam'
import { membershipsbycompetition } from './modules/membershipsbycompetition'
import { membershipsbyteam } from './modules/membershipsbyteam'
import { player } from './modules/player'
import { playergamestatsbydate } from './modules/playergamestatsbydate'
import { playergamestatsbyplayer } from './modules/playergamestatsbyplayer'
import { playerseasonstats } from './modules/playerseasonstats'
import { playerseasonstatsbyplayer } from './modules/playerseasonstatsbyplayer'
import { playerseasonstatsbyteam } from './modules/playerseasonstatsbyteam'
import { players } from './modules/players'
import { playersbyteam } from './modules/playersbyteam'
import { recentlychangedmemberships } from './modules/recentlychangedmemberships'
import { schedule } from './modules/schedule'
import { seasonteams } from './modules/seasonteams'
import { standings } from './modules/standings'
import { teamgamestatsbydate } from './modules/teamgamestatsbydate'
import { teamseasonstats } from './modules/teamseasonstats'
import { teams } from './modules/teams'
import { upcomingdfsslatesbycompetition } from './modules/upcomingdfsslatesbycompetition'
import { upcomingschedulebyplayer } from './modules/upcomingschedulebyplayer'
import { venues } from './modules/venues'

export const app = new Elysia()
  .use(activememberships)
  .use(areas)
  .use(boxscore)
  .use(boxscores)
  .use(boxscoresbycompetition)
  .use(boxscoresdelta)
  .use(boxscoresdeltabycompetition)
  .use(competitiondetails)
  .use(competitionhierarchy)
  .use(competitions)
  .use(dfsslatesbydate)
  .use(gamesbydate)
  .use(historicalmemberships)
  .use(historicalmembershipsbycompetition)
  .use(historicalmembershipsbyteam)
  .use(membershipsbycompetition)
  .use(membershipsbyteam)
  .use(player)
  .use(playergamestatsbydate)
  .use(playergamestatsbyplayer)
  .use(playerseasonstats)
  .use(playerseasonstatsbyplayer)
  .use(playerseasonstatsbyteam)
  .use(players)
  .use(playersbyteam)
  .use(recentlychangedmemberships)
  .use(schedule)
  .use(seasonteams)
  .use(standings)
  .use(teamgamestatsbydate)
  .use(teamseasonstats)
  .use(teams)
  .use(upcomingdfsslatesbycompetition)
  .use(upcomingschedulebyplayer)
  .use(venues)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
