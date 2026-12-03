import { Elysia } from 'elysia'
import { activeboxscores } from './modules/activeboxscores'
import { allteams } from './modules/allteams'
import { areanygamesinprogress } from './modules/areanygamesinprogress'
import { boxscore } from './modules/boxscore'
import { boxscorebyscoreidv3 } from './modules/boxscorebyscoreidv3'
import { boxscorev3 } from './modules/boxscorev3'
import { boxscores } from './modules/boxscores'
import { boxscoresdelta } from './modules/boxscoresdelta'
import { boxscoresdeltav3 } from './modules/boxscoresdeltav3'
import { byes } from './modules/byes'
import { currentseason } from './modules/currentseason'
import { currentweek } from './modules/currentweek'
import { dailyfantasyplayers } from './modules/dailyfantasyplayers'
import { dailyfantasypoints } from './modules/dailyfantasypoints'
import { dfsslatesbydate } from './modules/dfsslatesbydate'
import { dfsslatesbyweek } from './modules/dfsslatesbyweek'
import { fantasydefensebygame } from './modules/fantasydefensebygame'
import { fantasydefensebygamebyteam } from './modules/fantasydefensebygamebyteam'
import { fantasydefensebyseason } from './modules/fantasydefensebyseason'
import { fantasydefensebyseasonbyteam } from './modules/fantasydefensebyseasonbyteam'
import { fantasyplayers } from './modules/fantasyplayers'
import { fantasyplayersidp } from './modules/fantasyplayersidp'
import { finalboxscores } from './modules/finalboxscores'
import { freeagents } from './modules/freeagents'
import { gameleagueleaders } from './modules/gameleagueleaders'
import { gamestats } from './modules/gamestats'
import { gamestatsbyweek } from './modules/gamestatsbyweek'
import { injuries } from './modules/injuries'
import { lastcompletedseason } from './modules/lastcompletedseason'
import { lastcompletedweek } from './modules/lastcompletedweek'
import { liveboxscores } from './modules/liveboxscores'
import { news } from './modules/news'
import { newsbydate } from './modules/newsbydate'
import { newsbyplayerid } from './modules/newsbyplayerid'
import { newsbyteam } from './modules/newsbyteam'
import { player } from './modules/player'
import { playergameredzoneinsidefivestats } from './modules/playergameredzoneinsidefivestats'
import { playergameredzoneinsidetenstats } from './modules/playergameredzoneinsidetenstats'
import { playergameredzonestats } from './modules/playergameredzonestats'
import { playergamestatsbyplayerid } from './modules/playergamestatsbyplayerid'
import { playergamestatsbyseason } from './modules/playergamestatsbyseason'
import { playergamestatsbyteam } from './modules/playergamestatsbyteam'
import { playergamestatsbyweek } from './modules/playergamestatsbyweek'
import { playergamestatsbyweekdelta } from './modules/playergamestatsbyweekdelta'
import { playergamestatsdelta } from './modules/playergamestatsdelta'
import { playerownership } from './modules/playerownership'
import { playerseasonredzoneinsidefivestats } from './modules/playerseasonredzoneinsidefivestats'
import { playerseasonredzoneinsidetenstats } from './modules/playerseasonredzoneinsidetenstats'
import { playerseasonredzonestats } from './modules/playerseasonredzonestats'
import { playerseasonstats } from './modules/playerseasonstats'
import { playerseasonstatsbyplayerid } from './modules/playerseasonstatsbyplayerid'
import { playerseasonstatsbyteam } from './modules/playerseasonstatsbyteam'
import { playerseasonthirddownstats } from './modules/playerseasonthirddownstats'
import { players } from './modules/players'
import { probowlers } from './modules/probowlers'
import { recentlyupdatedboxscores } from './modules/recentlyupdatedboxscores'
import { rookies } from './modules/rookies'
import { schedules } from './modules/schedules'
import { scores } from './modules/scores'
import { scoresbydate } from './modules/scoresbydate'
import { scoresbyweek } from './modules/scoresbyweek'
import { seasonleagueleaders } from './modules/seasonleagueleaders'
import { simulatedboxscoresv3 } from './modules/simulatedboxscoresv3'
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
  .use(activeboxscores)
  .use(allteams)
  .use(areanygamesinprogress)
  .use(boxscore)
  .use(boxscorebyscoreidv3)
  .use(boxscorev3)
  .use(boxscores)
  .use(boxscoresdelta)
  .use(boxscoresdeltav3)
  .use(byes)
  .use(currentseason)
  .use(currentweek)
  .use(dailyfantasyplayers)
  .use(dailyfantasypoints)
  .use(dfsslatesbydate)
  .use(dfsslatesbyweek)
  .use(fantasydefensebygame)
  .use(fantasydefensebygamebyteam)
  .use(fantasydefensebyseason)
  .use(fantasydefensebyseasonbyteam)
  .use(fantasyplayers)
  .use(fantasyplayersidp)
  .use(finalboxscores)
  .use(freeagents)
  .use(gameleagueleaders)
  .use(gamestats)
  .use(gamestatsbyweek)
  .use(injuries)
  .use(lastcompletedseason)
  .use(lastcompletedweek)
  .use(liveboxscores)
  .use(news)
  .use(newsbydate)
  .use(newsbyplayerid)
  .use(newsbyteam)
  .use(player)
  .use(playergameredzoneinsidefivestats)
  .use(playergameredzoneinsidetenstats)
  .use(playergameredzonestats)
  .use(playergamestatsbyplayerid)
  .use(playergamestatsbyseason)
  .use(playergamestatsbyteam)
  .use(playergamestatsbyweek)
  .use(playergamestatsbyweekdelta)
  .use(playergamestatsdelta)
  .use(playerownership)
  .use(playerseasonredzoneinsidefivestats)
  .use(playerseasonredzoneinsidetenstats)
  .use(playerseasonredzonestats)
  .use(playerseasonstats)
  .use(playerseasonstatsbyplayerid)
  .use(playerseasonstatsbyteam)
  .use(playerseasonthirddownstats)
  .use(players)
  .use(probowlers)
  .use(recentlyupdatedboxscores)
  .use(rookies)
  .use(schedules)
  .use(scores)
  .use(scoresbydate)
  .use(scoresbyweek)
  .use(seasonleagueleaders)
  .use(simulatedboxscoresv3)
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
