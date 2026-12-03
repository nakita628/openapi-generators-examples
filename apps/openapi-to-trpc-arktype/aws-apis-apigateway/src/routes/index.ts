import { initTRPC } from '@trpc/server'
import { apikeysRouter } from './apikeys'
import { restapisRouter } from './restapis'
import { domainnamesRouter } from './domainnames'
import { usageplansRouter } from './usageplans'
import { vpclinksRouter } from './vpclinks'
import { clientcertificatesRouter } from './clientcertificates'
import { accountRouter } from './account'
import { sdktypesRouter } from './sdktypes'
import { tagsRouter } from './tags'
import { apikeysModeImportFormatRouter } from './apikeys-mode-import-format'
import { restapisModeImportRouter } from './restapis-mode-import'

const t = initTRPC.create()

export const appRouter = t.router({
  apikeys: apikeysRouter,
  restapis: restapisRouter,
  domainnames: domainnamesRouter,
  usageplans: usageplansRouter,
  vpclinks: vpclinksRouter,
  clientcertificates: clientcertificatesRouter,
  account: accountRouter,
  sdktypes: sdktypesRouter,
  tags: tagsRouter,
  apikeysModeImportFormat: apikeysModeImportFormatRouter,
  restapisModeImport: restapisModeImportRouter,
})
