import { initTRPC } from '@trpc/server'
import { catalogsRouter } from './catalogs'
import { schemasRouter } from './schemas'
import { stagingTablesRouter } from './staging-tables'
import { tablesRouter } from './tables'
import { volumesRouter } from './volumes'
import { temporaryModelVersionCredentialsRouter } from './temporary-model-version-credentials'
import { temporaryTableCredentialsRouter } from './temporary-table-credentials'
import { temporaryVolumeCredentialsRouter } from './temporary-volume-credentials'
import { functionsRouter } from './functions'
import { modelsRouter } from './models'
import { temporaryPathCredentialsRouter } from './temporary-path-credentials'
import { permissionsRouter } from './permissions'
import { metastoreSummaryRouter } from './metastore-summary'
import { credentialsRouter } from './credentials'
import { externalLocationsRouter } from './external-locations'
import { deltaRouter } from './delta'

const t = initTRPC.create()

export const appRouter = t.router({
  catalogs: catalogsRouter,
  schemas: schemasRouter,
  stagingTables: stagingTablesRouter,
  tables: tablesRouter,
  volumes: volumesRouter,
  temporaryModelVersionCredentials: temporaryModelVersionCredentialsRouter,
  temporaryTableCredentials: temporaryTableCredentialsRouter,
  temporaryVolumeCredentials: temporaryVolumeCredentialsRouter,
  functions: functionsRouter,
  models: modelsRouter,
  temporaryPathCredentials: temporaryPathCredentialsRouter,
  permissions: permissionsRouter,
  metastoreSummary: metastoreSummaryRouter,
  credentials: credentialsRouter,
  externalLocations: externalLocationsRouter,
  delta: deltaRouter,
})
