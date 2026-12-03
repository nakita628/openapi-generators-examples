import { initTRPC } from '@trpc/server'
import { translationsJsonRouter } from './translations-json'
import { translationsTxtRouter } from './translations-txt'
import { translationsShaRouter } from './translations-sha'
import { checksumJsonRouter } from './checksum-json'
import { checksumTxtRouter } from './checksum-txt'
import { checksumShaRouter } from './checksum-sha'
import { rootRouter } from './root'
import { openapiJsonRouter } from './openapi-json'
import { openapiShaRouter } from './openapi-sha'

const t = initTRPC.create()

export const appRouter = t.router({
  translationsJson: translationsJsonRouter,
  translationsTxt: translationsTxtRouter,
  translationsSha: translationsShaRouter,
  checksumJson: checksumJsonRouter,
  checksumTxt: checksumTxtRouter,
  checksumSha: checksumShaRouter,
  root: rootRouter,
  openapiJson: openapiJsonRouter,
  openapiSha: openapiShaRouter,
})
