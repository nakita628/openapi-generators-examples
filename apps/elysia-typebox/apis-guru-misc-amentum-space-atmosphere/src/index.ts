import { Elysia } from 'elysia'
import { jb2008 } from './modules/jb2008'
import { nrlmsise00 } from './modules/nrlmsise00'
import { wamIpe } from './modules/wamIpe'

export const app = new Elysia().use(jb2008).use(nrlmsise00).use(wamIpe)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
