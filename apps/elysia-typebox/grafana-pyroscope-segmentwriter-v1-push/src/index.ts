import { Elysia } from 'elysia'
import { segmentwriterV1Segmentwriterservice } from './modules/segmentwriterV1Segmentwriterservice'

export const app = new Elysia().use(segmentwriterV1Segmentwriterservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
