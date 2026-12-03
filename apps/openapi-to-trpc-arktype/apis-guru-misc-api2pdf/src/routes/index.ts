import { initTRPC } from '@trpc/server'
import { chromeRouter } from './chrome'
import { libreofficeRouter } from './libreoffice'
import { mergeRouter } from './merge'
import { wkhtmltopdfRouter } from './wkhtmltopdf'
import { zebraRouter } from './zebra'

const t = initTRPC.create()

export const appRouter = t.router({
  chrome: chromeRouter,
  libreoffice: libreofficeRouter,
  merge: mergeRouter,
  wkhtmltopdf: wkhtmltopdfRouter,
  zebra: zebraRouter,
})
