import { initTRPC } from '@trpc/server'
import { associationsRouter } from './associations'
import { codereviewsRouter } from './codereviews'
import { feedbackRouter } from './feedback'
import { codereviewsTypeRouter } from './codereviews-type'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  associations: associationsRouter,
  codereviews: codereviewsRouter,
  feedback: feedbackRouter,
  codereviewsType: codereviewsTypeRouter,
  tags: tagsRouter,
})
