import { Elysia } from 'elysia'
import { allteams } from './modules/allteams'
import { areanygamesinprogress } from './modules/areanygamesinprogress'
import { currentseason } from './modules/currentseason'
import { depthcharts } from './modules/depthcharts'
import { freeagents } from './modules/freeagents'
import { games } from './modules/games'
import { gamesbydate } from './modules/gamesbydate'
import { news } from './modules/news'
import { newsbydate } from './modules/newsbydate'
import { newsbyplayerid } from './modules/newsbyplayerid'
import { player } from './modules/player'
import { players } from './modules/players'
import { referees } from './modules/referees'
import { stadiums } from './modules/stadiums'
import { standings } from './modules/standings'
import { teamgamestatsbydate } from './modules/teamgamestatsbydate'
import { teamgamestatsbyseason } from './modules/teamgamestatsbyseason'
import { teamseasonstats } from './modules/teamseasonstats'
import { teams } from './modules/teams'

export const app = new Elysia()
  .use(allteams)
  .use(areanygamesinprogress)
  .use(currentseason)
  .use(depthcharts)
  .use(freeagents)
  .use(games)
  .use(gamesbydate)
  .use(news)
  .use(newsbydate)
  .use(newsbyplayerid)
  .use(player)
  .use(players)
  .use(referees)
  .use(stadiums)
  .use(standings)
  .use(teamgamestatsbydate)
  .use(teamgamestatsbyseason)
  .use(teamseasonstats)
  .use(teams)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
