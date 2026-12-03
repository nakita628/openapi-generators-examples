import { Elysia } from 'elysia'
import { areanygamesinprogress } from './modules/areanygamesinprogress'
import { currentseason } from './modules/currentseason'
import { games } from './modules/games'
import { gamesbydate } from './modules/gamesbydate'
import { injuredplayers } from './modules/injuredplayers'
import { leaguehierarchy } from './modules/leaguehierarchy'
import { player } from './modules/player'
import { players } from './modules/players'
import { stadiums } from './modules/stadiums'
import { teamgamestatsbydate } from './modules/teamgamestatsbydate'
import { teamgamestatsbyseason } from './modules/teamgamestatsbyseason'
import { teamschedule } from './modules/teamschedule'
import { teamseasonstats } from './modules/teamseasonstats'
import { tournament } from './modules/tournament'
import { teams } from './modules/teams'

export const app = new Elysia()
  .use(areanygamesinprogress)
  .use(currentseason)
  .use(games)
  .use(gamesbydate)
  .use(injuredplayers)
  .use(leaguehierarchy)
  .use(player)
  .use(players)
  .use(stadiums)
  .use(teamgamestatsbydate)
  .use(teamgamestatsbyseason)
  .use(teamschedule)
  .use(teamseasonstats)
  .use(tournament)
  .use(teams)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
