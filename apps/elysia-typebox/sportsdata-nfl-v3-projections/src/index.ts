import { Elysia } from 'elysia'
import { dfsslateownershipprojectionsbyslateid } from './modules/dfsslateownershipprojectionsbyslateid'
import { dfsslatesbydate } from './modules/dfsslatesbydate'
import { dfsslatesbyweek } from './modules/dfsslatesbyweek'
import { fantasydefenseprojectionsbygame } from './modules/fantasydefenseprojectionsbygame'
import { fantasydefenseprojectionsbyseason } from './modules/fantasydefenseprojectionsbyseason'
import { idpplayergameprojectionstatsbyplayerid } from './modules/idpplayergameprojectionstatsbyplayerid'
import { idpplayergameprojectionstatsbyteam } from './modules/idpplayergameprojectionstatsbyteam'
import { idpplayergameprojectionstatsbyweek } from './modules/idpplayergameprojectionstatsbyweek'
import { injuredplayers } from './modules/injuredplayers'
import { playergameprojectionstatsbyplayerid } from './modules/playergameprojectionstatsbyplayerid'
import { playergameprojectionstatsbyteam } from './modules/playergameprojectionstatsbyteam'
import { playergameprojectionstatsbyweek } from './modules/playergameprojectionstatsbyweek'
import { playerseasonprojectionstats } from './modules/playerseasonprojectionstats'
import { playerseasonprojectionstatsbyplayerid } from './modules/playerseasonprojectionstatsbyplayerid'
import { playerseasonprojectionstatsbyteam } from './modules/playerseasonprojectionstatsbyteam'
import { upcomingdfsslateownershipprojections } from './modules/upcomingdfsslateownershipprojections'

export const app = new Elysia()
  .use(dfsslateownershipprojectionsbyslateid)
  .use(dfsslatesbydate)
  .use(dfsslatesbyweek)
  .use(fantasydefenseprojectionsbygame)
  .use(fantasydefenseprojectionsbyseason)
  .use(idpplayergameprojectionstatsbyplayerid)
  .use(idpplayergameprojectionstatsbyteam)
  .use(idpplayergameprojectionstatsbyweek)
  .use(injuredplayers)
  .use(playergameprojectionstatsbyplayerid)
  .use(playergameprojectionstatsbyteam)
  .use(playergameprojectionstatsbyweek)
  .use(playerseasonprojectionstats)
  .use(playerseasonprojectionstatsbyplayerid)
  .use(playerseasonprojectionstatsbyteam)
  .use(upcomingdfsslateownershipprojections)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
