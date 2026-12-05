import { Elysia } from 'elysia'
import { sequence } from './modules/sequence'

export const app = new Elysia().use(sequence)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
