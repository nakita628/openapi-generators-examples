import { Hono } from 'hono'
import {
  getJobsBatchHandler,
  postJobsBatchHandler,
  deleteJobsBatchJobIdHandler,
  getJobsBatchJobIdInfoHandler,
  getJobsBatchJobIdProgressHandler,
  getJobsBatchJobIdStatusHandler,
  getJobsCisHandler,
  postJobsCisHandler,
  deleteJobsCisJobIdHandler,
  getJobsCisJobIdInfoHandler,
  getJobsCisJobIdProgressHandler,
  getJobsCisJobIdStatusHandler,
  getJobsDpsHandler,
  postJobsDpsHandler,
  deleteJobsDpsJobIdHandler,
  getJobsDpsJobIdInfoHandler,
  getJobsDpsJobIdProgressHandler,
  getJobsDpsJobIdStatusHandler,
  getJobsEmployerEmployerIdHandler,
  getJobsPayRunsHandler,
  postJobsPayRunsHandler,
  deleteJobsPayRunsJobIdHandler,
  getJobsPayRunsJobIdInfoHandler,
  getJobsPayRunsJobIdProgressHandler,
  getJobsPayRunsJobIdStatusHandler,
  getJobsRtiHandler,
  postJobsRtiHandler,
  deleteJobsRtiJobIdHandler,
  getJobsRtiJobIdInfoHandler,
  getJobsRtiJobIdProgressHandler,
  getJobsRtiJobIdStatusHandler,
  getJobsThirdPartyHandler,
  postJobsThirdPartyHandler,
  deleteJobsThirdPartyJobIdHandler,
  getJobsThirdPartyJobIdInfoHandler,
  getJobsThirdPartyJobIdProgressHandler,
  getJobsThirdPartyJobIdStatusHandler,
} from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/Jobs/Batch',
    getJobsBatchHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Jobs/Batch',
    postJobsBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Jobs/Batch/:JobId',
    deleteJobsBatchJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Batch/:JobId/Info',
    getJobsBatchJobIdInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Batch/:JobId/Progress',
    getJobsBatchJobIdProgressHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Batch/:JobId/Status',
    getJobsBatchJobIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Cis',
    getJobsCisHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Jobs/Cis',
    postJobsCisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Jobs/Cis/:JobId',
    deleteJobsCisJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Cis/:JobId/Info',
    getJobsCisJobIdInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Cis/:JobId/Progress',
    getJobsCisJobIdProgressHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Cis/:JobId/Status',
    getJobsCisJobIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Dps',
    getJobsDpsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Jobs/Dps',
    postJobsDpsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Jobs/Dps/:JobId',
    deleteJobsDpsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Dps/:JobId/Info',
    getJobsDpsJobIdInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Dps/:JobId/Progress',
    getJobsDpsJobIdProgressHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Dps/:JobId/Status',
    getJobsDpsJobIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Employer/:EmployerId',
    getJobsEmployerEmployerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/PayRuns',
    getJobsPayRunsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Jobs/PayRuns',
    postJobsPayRunsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Jobs/PayRuns/:JobId',
    deleteJobsPayRunsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/PayRuns/:JobId/Info',
    getJobsPayRunsJobIdInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/PayRuns/:JobId/Progress',
    getJobsPayRunsJobIdProgressHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/PayRuns/:JobId/Status',
    getJobsPayRunsJobIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Rti',
    getJobsRtiHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Jobs/Rti',
    postJobsRtiHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Jobs/Rti/:JobId',
    deleteJobsRtiJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Rti/:JobId/Info',
    getJobsRtiJobIdInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Rti/:JobId/Progress',
    getJobsRtiJobIdProgressHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/Rti/:JobId/Status',
    getJobsRtiJobIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/ThirdParty',
    getJobsThirdPartyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Jobs/ThirdParty',
    postJobsThirdPartyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Jobs/ThirdParty/:JobId',
    deleteJobsThirdPartyJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/ThirdParty/:JobId/Info',
    getJobsThirdPartyJobIdInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/ThirdParty/:JobId/Progress',
    getJobsThirdPartyJobIdProgressHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Jobs/ThirdParty/:JobId/Status',
    getJobsThirdPartyJobIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
