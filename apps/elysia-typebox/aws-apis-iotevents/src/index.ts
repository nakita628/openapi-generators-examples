import { Elysia } from 'elysia'
import { alarmModels } from './modules/alarmModels'
import { detectorModels } from './modules/detectorModels'
import { inputs } from './modules/inputs'
import { analysis } from './modules/analysis'
import { logging } from './modules/logging'
import { inputRoutings } from './modules/inputRoutings'
import { tagsResourcearn } from './modules/tagsResourcearn'
import { tagsResourcearnTagkeys } from './modules/tagsResourcearnTagkeys'

export const app = new Elysia()
  .use(alarmModels)
  .use(detectorModels)
  .use(inputs)
  .use(analysis)
  .use(logging)
  .use(inputRoutings)
  .use(tagsResourcearn)
  .use(tagsResourcearnTagkeys)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
