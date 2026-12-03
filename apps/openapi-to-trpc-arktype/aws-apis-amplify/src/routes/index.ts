import { initTRPC } from '@trpc/server'
import { appsRouter } from './apps'
import { webhooksRouter } from './webhooks'
import { artifactsRouter } from './artifacts'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  apps: appsRouter,
  webhooks: webhooksRouter,
  artifacts: artifactsRouter,
  tags: tagsRouter,
})
