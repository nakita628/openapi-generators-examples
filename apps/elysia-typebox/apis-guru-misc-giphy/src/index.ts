import { Elysia } from 'elysia'
import { gifs } from './modules/gifs'
import { stickers } from './modules/stickers'

export const app = new Elysia().use(gifs).use(stickers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
