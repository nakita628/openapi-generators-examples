import { Elysia } from 'elysia'
import { about } from './modules/about'
import { apps } from './modules/apps'
import { changes } from './modules/changes'
import { channels } from './modules/channels'
import { drives } from './modules/drives'
import { files } from './modules/files'
import { teamdrives } from './modules/teamdrives'

export const app = new Elysia()
  .use(about)
  .use(apps)
  .use(changes)
  .use(channels)
  .use(drives)
  .use(files)
  .use(teamdrives)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
