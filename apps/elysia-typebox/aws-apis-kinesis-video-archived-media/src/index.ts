import { Elysia } from 'elysia'
import { getclip } from './modules/getclip'
import { getdashstreamingsessionurl } from './modules/getdashstreamingsessionurl'
import { gethlsstreamingsessionurl } from './modules/gethlsstreamingsessionurl'
import { getimages } from './modules/getimages'
import { getmediaforfragmentlist } from './modules/getmediaforfragmentlist'
import { listfragments } from './modules/listfragments'

export const app = new Elysia()
  .use(getclip)
  .use(getdashstreamingsessionurl)
  .use(gethlsstreamingsessionurl)
  .use(getimages)
  .use(getmediaforfragmentlist)
  .use(listfragments)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
