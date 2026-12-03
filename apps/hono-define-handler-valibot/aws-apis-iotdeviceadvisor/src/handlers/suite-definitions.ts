import { Hono } from 'hono'
import {
  getSuiteDefinitionsHandler,
  postSuiteDefinitionsHandler,
  getSuiteDefinitionsSuiteDefinitionIdHandler,
  deleteSuiteDefinitionsSuiteDefinitionIdHandler,
  patchSuiteDefinitionsSuiteDefinitionIdHandler,
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdHandler,
  getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportHandler,
  postSuiteDefinitionsSuiteDefinitionIdSuiteRunsHandler,
  postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopHandler,
} from '../routes'

export const suiteDefinitionsHandler = new Hono()
  .get(
    '/suiteDefinitions',
    getSuiteDefinitionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/suiteDefinitions',
    postSuiteDefinitionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId',
    getSuiteDefinitionsSuiteDefinitionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suiteDefinitions/:suiteDefinitionId',
    deleteSuiteDefinitionsSuiteDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/suiteDefinitions/:suiteDefinitionId',
    patchSuiteDefinitionsSuiteDefinitionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId',
    getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/report',
    getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns',
    postSuiteDefinitionsSuiteDefinitionIdSuiteRunsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/stop',
    postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
