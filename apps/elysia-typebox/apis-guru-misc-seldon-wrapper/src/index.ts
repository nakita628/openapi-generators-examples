import { Elysia } from 'elysia'
import { aggregate } from './modules/aggregate'
import { predict } from './modules/predict'
import { route } from './modules/route'
import { sendFeedback } from './modules/sendFeedback'
import { transformInput } from './modules/transformInput'
import { transformOutput } from './modules/transformOutput'

export const app = new Elysia()
  .use(aggregate)
  .use(predict)
  .use(route)
  .use(sendFeedback)
  .use(transformInput)
  .use(transformOutput)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
