import { Elysia } from 'elysia'
import { messages } from './modules/messages'
import { pipelines } from './modules/pipelines'
import { channels } from './modules/channels'
import { datasets } from './modules/datasets'
import { datastores } from './modules/datastores'
import { logging } from './modules/logging'
import { tagsResourcearn } from './modules/tagsResourcearn'
import { pipelineactivities } from './modules/pipelineactivities'
import { tagsResourcearnTagkeys } from './modules/tagsResourcearnTagkeys'

export const app = new Elysia()
  .use(messages)
  .use(pipelines)
  .use(channels)
  .use(datasets)
  .use(datastores)
  .use(logging)
  .use(tagsResourcearn)
  .use(pipelineactivities)
  .use(tagsResourcearnTagkeys)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
