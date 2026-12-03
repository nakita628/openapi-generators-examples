import { Elysia } from 'elysia'
import { earlydaymotion } from './modules/earlydaymotion'
import { earlydaymotions } from './modules/earlydaymotions'
import { oralquestions } from './modules/oralquestions'
import { oralquestiontimes } from './modules/oralquestiontimes'

export const app = new Elysia()
  .use(earlydaymotion)
  .use(earlydaymotions)
  .use(oralquestions)
  .use(oralquestiontimes)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
