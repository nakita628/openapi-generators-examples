import { Elysia } from 'elysia'
import { applyYaraRules } from './modules/applyYaraRules'
import { clean } from './modules/clean'
import { emulationOutput } from './modules/emulationOutput'
import { generatePartialYaraRules } from './modules/generatePartialYaraRules'
import { unpack } from './modules/unpack'

export const app = new Elysia()
  .use(applyYaraRules)
  .use(clean)
  .use(emulationOutput)
  .use(generatePartialYaraRules)
  .use(unpack)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
