import { Elysia } from 'elysia'
import { allteams } from './modules/allteams'
import { areanygamesinprogress } from './modules/areanygamesinprogress'
import { byes } from './modules/byes'
import { currentseason } from './modules/currentseason'
import { currentweek } from './modules/currentweek'
import { depthcharts } from './modules/depthcharts'
import { freeagents } from './modules/freeagents'
import { gamestats } from './modules/gamestats'
import { gamestatsbyweek } from './modules/gamestatsbyweek'
import { lastcompletedseason } from './modules/lastcompletedseason'
import { lastcompletedweek } from './modules/lastcompletedweek'
import { news } from './modules/news'
import { newsbydate } from './modules/newsbydate'
import { newsbyplayerid } from './modules/newsbyplayerid'
import { newsbyteam } from './modules/newsbyteam'
import { ping } from './modules/ping'
import { player } from './modules/player'
import { players } from './modules/players'
import { referees } from './modules/referees'
import { rookies } from './modules/rookies'
import { schedules } from './modules/schedules'
import { scores } from './modules/scores'
import { scoresbydate } from './modules/scoresbydate'
import { scoresbyweek } from './modules/scoresbyweek'
import { simulatedscores } from './modules/simulatedscores'
import { stadiums } from './modules/stadiums'
import { standings } from './modules/standings'
import { teamgamestats } from './modules/teamgamestats'
import { teamgamestatsbyseason } from './modules/teamgamestatsbyseason'
import { teamseasonstats } from './modules/teamseasonstats'
import { teams } from './modules/teams'
import { timeframes } from './modules/timeframes'
import { upcomingseason } from './modules/upcomingseason'
import { upcomingweek } from './modules/upcomingweek'

export const app = new Elysia()
  .use(allteams)
  .use(areanygamesinprogress)
  .use(byes)
  .use(currentseason)
  .use(currentweek)
  .use(depthcharts)
  .use(freeagents)
  .use(gamestats)
  .use(gamestatsbyweek)
  .use(lastcompletedseason)
  .use(lastcompletedweek)
  .use(news)
  .use(newsbydate)
  .use(newsbyplayerid)
  .use(newsbyteam)
  .use(ping)
  .use(player)
  .use(players)
  .use(referees)
  .use(rookies)
  .use(schedules)
  .use(scores)
  .use(scoresbydate)
  .use(scoresbyweek)
  .use(simulatedscores)
  .use(stadiums)
  .use(standings)
  .use(teamgamestats)
  .use(teamgamestatsbyseason)
  .use(teamseasonstats)
  .use(teams)
  .use(timeframes)
  .use(upcomingseason)
  .use(upcomingweek)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
