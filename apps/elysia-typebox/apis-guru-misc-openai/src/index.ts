import { Elysia } from 'elysia'
import { answers } from './modules/answers'
import { audio } from './modules/audio'
import { chat } from './modules/chat'
import { classifications } from './modules/classifications'
import { completions } from './modules/completions'
import { edits } from './modules/edits'
import { embeddings } from './modules/embeddings'
import { engines } from './modules/engines'
import { files } from './modules/files'
import { fineTunes } from './modules/fineTunes'
import { images } from './modules/images'
import { models } from './modules/models'
import { moderations } from './modules/moderations'

export const app = new Elysia()
  .use(answers)
  .use(audio)
  .use(chat)
  .use(classifications)
  .use(completions)
  .use(edits)
  .use(embeddings)
  .use(engines)
  .use(files)
  .use(fineTunes)
  .use(images)
  .use(models)
  .use(moderations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
