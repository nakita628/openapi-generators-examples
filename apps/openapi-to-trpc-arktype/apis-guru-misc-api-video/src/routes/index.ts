import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { analyticsRouter } from './analytics'
import { authRouter } from './auth'
import { liveStreamsRouter } from './live-streams'
import { playersRouter } from './players'
import { uploadRouter } from './upload'
import { uploadTokensRouter } from './upload-tokens'
import { videosRouter } from './videos'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  analytics: analyticsRouter,
  auth: authRouter,
  liveStreams: liveStreamsRouter,
  players: playersRouter,
  upload: uploadRouter,
  uploadTokens: uploadTokensRouter,
  videos: videosRouter,
  webhooks: webhooksRouter,
})
