import { Elysia } from 'elysia'
import { additions } from './modules/additions'
import { changes } from './modules/changes'
import { deletions } from './modules/deletions'
import { incidents } from './modules/incidents'
import { leagues } from './modules/leagues'
import { lives } from './modules/lives'
import { matches } from './modules/matches'
import { players } from './modules/players'
import { series } from './modules/series'
import { teams } from './modules/teams'
import { tournaments } from './modules/tournaments'
import { videogames } from './modules/videogames'

export const app = new Elysia()
  .use(additions)
  .use(changes)
  .use(deletions)
  .use(incidents)
  .use(leagues)
  .use(lives)
  .use(matches)
  .use(players)
  .use(series)
  .use(teams)
  .use(tournaments)
  .use(videogames)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
