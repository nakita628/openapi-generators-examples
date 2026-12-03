import { Elysia } from 'elysia'
import { currentseason } from './modules/currentseason'
import { dfsslatesbytournament } from './modules/dfsslatesbytournament'
import { injuries } from './modules/injuries'
import { injuriesbyhistorical } from './modules/injuriesbyhistorical'
import { leaderboard } from './modules/leaderboard'
import { news } from './modules/news'
import { newsbydate } from './modules/newsbydate'
import { newsbyplayerid } from './modules/newsbyplayerid'
import { player } from './modules/player'
import { playerseasonstats } from './modules/playerseasonstats'
import { playertournamentprojectionstats } from './modules/playertournamentprojectionstats'
import { playertournamentstatsbyplayer } from './modules/playertournamentstatsbyplayer'
import { players } from './modules/players'
import { tournaments } from './modules/tournaments'

export const app = new Elysia()
  .use(currentseason)
  .use(dfsslatesbytournament)
  .use(injuries)
  .use(injuriesbyhistorical)
  .use(leaderboard)
  .use(news)
  .use(newsbydate)
  .use(newsbyplayerid)
  .use(player)
  .use(playerseasonstats)
  .use(playertournamentprojectionstats)
  .use(playertournamentstatsbyplayer)
  .use(players)
  .use(tournaments)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
