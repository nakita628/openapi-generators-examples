import { Elysia } from 'elysia'
import { automateWorkflows } from './modules/automateWorkflows'
import { notes } from './modules/notes'
import { documentSplits } from './modules/documentSplits'
import { query } from './modules/query'
import { queryInsights } from './modules/queryInsights'
import { shuttleSystems } from './modules/shuttleSystems'
import { shuttleJobs } from './modules/shuttleJobs'
import { shuttleRuns } from './modules/shuttleRuns'
import { shuttleJobSchedules } from './modules/shuttleJobSchedules'
import { shuttlePathMappings } from './modules/shuttlePathMappings'
import { shuttlePathMappingImports } from './modules/shuttlePathMappingImports'
import { shuttleSubjectMappingImports } from './modules/shuttleSubjectMappingImports'
import { shuttleSubjectMappings } from './modules/shuttleSubjectMappings'
import { shuttleDiscoveredSubjects } from './modules/shuttleDiscoveredSubjects'
import { shuttlePathEntries } from './modules/shuttlePathEntries'
import { shuttleMappingErrors } from './modules/shuttleMappingErrors'
import { shuttleReports } from './modules/shuttleReports'
import { aiSessions } from './modules/aiSessions'

export const app = new Elysia()
  .use(automateWorkflows)
  .use(notes)
  .use(documentSplits)
  .use(query)
  .use(queryInsights)
  .use(shuttleSystems)
  .use(shuttleJobs)
  .use(shuttleRuns)
  .use(shuttleJobSchedules)
  .use(shuttlePathMappings)
  .use(shuttlePathMappingImports)
  .use(shuttleSubjectMappingImports)
  .use(shuttleSubjectMappings)
  .use(shuttleDiscoveredSubjects)
  .use(shuttlePathEntries)
  .use(shuttleMappingErrors)
  .use(shuttleReports)
  .use(aiSessions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
