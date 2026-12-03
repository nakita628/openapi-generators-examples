import { Elysia } from 'elysia'
import { areanygamesinprogress } from './modules/areanygamesinprogress'
import { boxscore } from './modules/boxscore'
import { boxscores } from './modules/boxscores'
import { boxscoresdelta } from './modules/boxscoresdelta'
import { currentseason } from './modules/currentseason'
import { games } from './modules/games'
import { gamesbydate } from './modules/gamesbydate'
import { injuredplayers } from './modules/injuredplayers'
import { leaguehierarchy } from './modules/leaguehierarchy'
import { player } from './modules/player'
import { playergameprojectionstatsbydate } from './modules/playergameprojectionstatsbydate'
import { playergameprojectionstatsbyplayer } from './modules/playergameprojectionstatsbyplayer'
import { playergamestatsbydate } from './modules/playergamestatsbydate'
import { playergamestatsbyplayer } from './modules/playergamestatsbyplayer'
import { playergamestatsbyseason } from './modules/playergamestatsbyseason'
import { playerseasonstats } from './modules/playerseasonstats'
import { playerseasonstatsbyplayer } from './modules/playerseasonstatsbyplayer'
import { playerseasonstatsbyteam } from './modules/playerseasonstatsbyteam'
import { players } from './modules/players'
import { stadiums } from './modules/stadiums'
import { teamgamestatsbydate } from './modules/teamgamestatsbydate'
import { teamgamestatsbyseason } from './modules/teamgamestatsbyseason'
import { teamseasonstats } from './modules/teamseasonstats'
import { tournament } from './modules/tournament'
import { teams } from './modules/teams'

export const app = new Elysia()
  .use(areanygamesinprogress)
  .use(boxscore)
  .use(boxscores)
  .use(boxscoresdelta)
  .use(currentseason)
  .use(games)
  .use(gamesbydate)
  .use(injuredplayers)
  .use(leaguehierarchy)
  .use(player)
  .use(playergameprojectionstatsbydate)
  .use(playergameprojectionstatsbyplayer)
  .use(playergamestatsbydate)
  .use(playergamestatsbyplayer)
  .use(playergamestatsbyseason)
  .use(playerseasonstats)
  .use(playerseasonstatsbyplayer)
  .use(playerseasonstatsbyteam)
  .use(players)
  .use(stadiums)
  .use(teamgamestatsbydate)
  .use(teamgamestatsbyseason)
  .use(teamseasonstats)
  .use(tournament)
  .use(teams)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
