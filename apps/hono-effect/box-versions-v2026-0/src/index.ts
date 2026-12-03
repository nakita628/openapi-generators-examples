import { Hono } from 'hono'
import {
  aiSessionsHandler,
  automateWorkflowsHandler,
  documentSplitsHandler,
  notesHandler,
  queryHandler,
  queryInsightsHandler,
  shuttleDiscoveredSubjectsHandler,
  shuttleJobSchedulesHandler,
  shuttleJobsHandler,
  shuttleMappingErrorsHandler,
  shuttlePathEntriesHandler,
  shuttlePathMappingImportsHandler,
  shuttlePathMappingsHandler,
  shuttleReportsHandler,
  shuttleRunsHandler,
  shuttleSubjectMappingImportsHandler,
  shuttleSubjectMappingsHandler,
  shuttleSystemsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', aiSessionsHandler)
  .route('/', automateWorkflowsHandler)
  .route('/', documentSplitsHandler)
  .route('/', notesHandler)
  .route('/', queryHandler)
  .route('/', queryInsightsHandler)
  .route('/', shuttleDiscoveredSubjectsHandler)
  .route('/', shuttleJobSchedulesHandler)
  .route('/', shuttleJobsHandler)
  .route('/', shuttleMappingErrorsHandler)
  .route('/', shuttlePathEntriesHandler)
  .route('/', shuttlePathMappingImportsHandler)
  .route('/', shuttlePathMappingsHandler)
  .route('/', shuttleReportsHandler)
  .route('/', shuttleRunsHandler)
  .route('/', shuttleSubjectMappingImportsHandler)
  .route('/', shuttleSubjectMappingsHandler)
  .route('/', shuttleSystemsHandler)

export default app
