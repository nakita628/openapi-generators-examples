import { Elysia } from 'elysia'
import { catalogs } from './modules/catalogs'
import { schemas } from './modules/schemas'
import { stagingTables } from './modules/stagingTables'
import { tables } from './modules/tables'
import { volumes } from './modules/volumes'
import { temporaryModelVersionCredentials } from './modules/temporaryModelVersionCredentials'
import { temporaryTableCredentials } from './modules/temporaryTableCredentials'
import { temporaryVolumeCredentials } from './modules/temporaryVolumeCredentials'
import { functions } from './modules/functions'
import { models } from './modules/models'
import { temporaryPathCredentials } from './modules/temporaryPathCredentials'
import { permissions } from './modules/permissions'
import { metastoreSummary } from './modules/metastoreSummary'
import { credentials } from './modules/credentials'
import { externalLocations } from './modules/externalLocations'
import { delta } from './modules/delta'

export const app = new Elysia()
  .use(catalogs)
  .use(schemas)
  .use(stagingTables)
  .use(tables)
  .use(volumes)
  .use(temporaryModelVersionCredentials)
  .use(temporaryTableCredentials)
  .use(temporaryVolumeCredentials)
  .use(functions)
  .use(models)
  .use(temporaryPathCredentials)
  .use(permissions)
  .use(metastoreSummary)
  .use(credentials)
  .use(externalLocations)
  .use(delta)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
