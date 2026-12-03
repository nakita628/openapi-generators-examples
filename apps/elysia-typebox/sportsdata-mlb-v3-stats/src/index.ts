import { Elysia } from 'elysia'
import { allteams } from './modules/allteams'
import { areanygamesinprogress } from './modules/areanygamesinprogress'
import { boxscore } from './modules/boxscore'
import { boxscores } from './modules/boxscores'
import { boxscoresdelta } from './modules/boxscoresdelta'
import { currentseason } from './modules/currentseason'
import { dfsslatesbydate } from './modules/dfsslatesbydate'
import { freeagents } from './modules/freeagents'
import { games } from './modules/games'
import { gamesbydate } from './modules/gamesbydate'
import { hittervspitcher } from './modules/hittervspitcher'
import { news } from './modules/news'
import { newsbydate } from './modules/newsbydate'
import { newsbyplayerid } from './modules/newsbyplayerid'
import { player } from './modules/player'
import { playergamestatsbydate } from './modules/playergamestatsbydate'
import { playergamestatsbyplayer } from './modules/playergamestatsbyplayer'
import { playergamestatsbyseason } from './modules/playergamestatsbyseason'
import { playerseasonawaystats } from './modules/playerseasonawaystats'
import { playerseasonhomestats } from './modules/playerseasonhomestats'
import { playerseasonsplitstats } from './modules/playerseasonsplitstats'
import { playerseasonstats } from './modules/playerseasonstats'
import { playerseasonstatsbyplayer } from './modules/playerseasonstatsbyplayer'
import { playerseasonstatsbyteam } from './modules/playerseasonstatsbyteam'
import { playerseasonstatssplitbyteam } from './modules/playerseasonstatssplitbyteam'
import { players } from './modules/players'
import { stadiums } from './modules/stadiums'
import { standings } from './modules/standings'
import { teamgamestatsbydate } from './modules/teamgamestatsbydate'
import { teamgamestatsbyseason } from './modules/teamgamestatsbyseason'
import { teamhittersvspitcher } from './modules/teamhittersvspitcher'
import { teamseasonstats } from './modules/teamseasonstats'
import { teams } from './modules/teams'

export const app = new Elysia()
  .use(allteams)
  .use(areanygamesinprogress)
  .use(boxscore)
  .use(boxscores)
  .use(boxscoresdelta)
  .use(currentseason)
  .use(dfsslatesbydate)
  .use(freeagents)
  .use(games)
  .use(gamesbydate)
  .use(hittervspitcher)
  .use(news)
  .use(newsbydate)
  .use(newsbyplayerid)
  .use(player)
  .use(playergamestatsbydate)
  .use(playergamestatsbyplayer)
  .use(playergamestatsbyseason)
  .use(playerseasonawaystats)
  .use(playerseasonhomestats)
  .use(playerseasonsplitstats)
  .use(playerseasonstats)
  .use(playerseasonstatsbyplayer)
  .use(playerseasonstatsbyteam)
  .use(playerseasonstatssplitbyteam)
  .use(players)
  .use(stadiums)
  .use(standings)
  .use(teamgamestatsbydate)
  .use(teamgamestatsbyseason)
  .use(teamhittersvspitcher)
  .use(teamseasonstats)
  .use(teams)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
