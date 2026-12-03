import { Elysia } from 'elysia'
import { absoluteRedirect } from './modules/absoluteRedirect'
import { anything } from './modules/anything'
import { base64 } from './modules/base64'
import { basicAuth } from './modules/basicAuth'
import { bearer } from './modules/bearer'
import { brotli } from './modules/brotli'
import { bytes } from './modules/bytes'
import { cache } from './modules/cache'
import { cookies } from './modules/cookies'
import { deflate } from './modules/deflate'
import { delay } from './modules/delay'
import { deleteModule } from './modules/delete'
import { deny } from './modules/deny'
import { digestAuth } from './modules/digestAuth'
import { drip } from './modules/drip'
import { encoding } from './modules/encoding'
import { etag } from './modules/etag'
import { get } from './modules/get'
import { gzip } from './modules/gzip'
import { headers } from './modules/headers'
import { hiddenBasicAuth } from './modules/hiddenBasicAuth'
import { html } from './modules/html'
import { image } from './modules/image'
import { ip } from './modules/ip'
import { json } from './modules/json'
import { links } from './modules/links'
import { patch } from './modules/patch'
import { post } from './modules/post'
import { put } from './modules/put'
import { range } from './modules/range'
import { redirectTo } from './modules/redirectTo'
import { redirect } from './modules/redirect'
import { relativeRedirect } from './modules/relativeRedirect'
import { responseHeaders } from './modules/responseHeaders'
import { robotsTxt } from './modules/robotsTxt'
import { status } from './modules/status'
import { streamBytes } from './modules/streamBytes'
import { stream } from './modules/stream'
import { userAgent } from './modules/userAgent'
import { uuid } from './modules/uuid'
import { xml } from './modules/xml'

export const app = new Elysia()
  .use(absoluteRedirect)
  .use(anything)
  .use(base64)
  .use(basicAuth)
  .use(bearer)
  .use(brotli)
  .use(bytes)
  .use(cache)
  .use(cookies)
  .use(deflate)
  .use(delay)
  .use(deleteModule)
  .use(deny)
  .use(digestAuth)
  .use(drip)
  .use(encoding)
  .use(etag)
  .use(get)
  .use(gzip)
  .use(headers)
  .use(hiddenBasicAuth)
  .use(html)
  .use(image)
  .use(ip)
  .use(json)
  .use(links)
  .use(patch)
  .use(post)
  .use(put)
  .use(range)
  .use(redirectTo)
  .use(redirect)
  .use(relativeRedirect)
  .use(responseHeaders)
  .use(robotsTxt)
  .use(status)
  .use(streamBytes)
  .use(stream)
  .use(userAgent)
  .use(uuid)
  .use(xml)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
