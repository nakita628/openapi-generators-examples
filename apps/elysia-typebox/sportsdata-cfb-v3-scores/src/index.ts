import { Elysia } from 'elysia'
import { areanygamesinprogress } from './modules/areanygamesinprogress'
import { currentseason } from './modules/currentseason'
import { currentseasondetails } from './modules/currentseasondetails'
import { currentseasontype } from './modules/currentseasontype'
import { currentweek } from './modules/currentweek'
import { games } from './modules/games'
import { gamesbydate } from './modules/gamesbydate'
import { gamesbyweek } from './modules/gamesbyweek'
import { injuredplayers } from './modules/injuredplayers'
import { leaguehierarchy } from './modules/leaguehierarchy'
import { player } from './modules/player'
import { players } from './modules/players'
import { stadiums } from './modules/stadiums'
import { teamgamestatsbyseason } from './modules/teamgamestatsbyseason'
import { teamgamestatsbyweek } from './modules/teamgamestatsbyweek'
import { teamseasonstats } from './modules/teamseasonstats'
import { teams } from './modules/teams'

export const app = new Elysia()
  .use(areanygamesinprogress)
  .use(currentseason)
  .use(currentseasondetails)
  .use(currentseasontype)
  .use(currentweek)
  .use(games)
  .use(gamesbydate)
  .use(gamesbyweek)
  .use(injuredplayers)
  .use(leaguehierarchy)
  .use(player)
  .use(players)
  .use(stadiums)
  .use(teamgamestatsbyseason)
  .use(teamgamestatsbyweek)
  .use(teamseasonstats)
  .use(teams)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
