import { Elysia } from 'elysia'
import { xCodeSamples } from './modules/xCodeSamples'
import { xHeaders } from './modules/xHeaders'
import { xExplorerEnabled } from './modules/xExplorerEnabled'
import { xSamplesLanguages } from './modules/xSamplesLanguages'
import { xProxyEnabled } from './modules/xProxyEnabled'

export const app = new Elysia()
  .use(xCodeSamples)
  .use(xHeaders)
  .use(xExplorerEnabled)
  .use(xSamplesLanguages)
  .use(xProxyEnabled)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
