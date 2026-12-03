import { Elysia } from 'elysia'
import { account } from './modules/account'
import { analytics } from './modules/analytics'
import { auth } from './modules/auth'
import { liveStreams } from './modules/liveStreams'
import { players } from './modules/players'
import { upload } from './modules/upload'
import { uploadTokens } from './modules/uploadTokens'
import { videos } from './modules/videos'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(account)
  .use(analytics)
  .use(auth)
  .use(liveStreams)
  .use(players)
  .use(upload)
  .use(uploadTokens)
  .use(videos)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
