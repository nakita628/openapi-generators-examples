import { Elysia } from 'elysia'
import { configurelogs } from './modules/configurelogs'
import { channel } from './modules/channel'
import { sourcelocation } from './modules/sourcelocation'
import { prefetchschedule } from './modules/prefetchschedule'
import { playbackconfiguration } from './modules/playbackconfiguration'
import { alertsResourcearn } from './modules/alertsResourcearn'
import { channels } from './modules/channels'
import { playbackconfigurations } from './modules/playbackconfigurations'
import { sourcelocations } from './modules/sourcelocations'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(configurelogs)
  .use(channel)
  .use(sourcelocation)
  .use(prefetchschedule)
  .use(playbackconfiguration)
  .use(alertsResourcearn)
  .use(channels)
  .use(playbackconfigurations)
  .use(sourcelocations)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
