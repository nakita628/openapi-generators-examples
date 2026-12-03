import { Hono } from 'hono'
import {
  getJobJobNameHandler,
  postJobJobNameHandler,
  deleteJobJobNameHandler,
  getJobJobNameAllocationsHandler,
  getJobJobNameDeploymentHandler,
  getJobJobNameDeploymentsHandler,
  postJobJobNameDispatchHandler,
  postJobJobNameEvaluateHandler,
  getJobJobNameEvaluationsHandler,
  postJobJobNamePeriodicForceHandler,
  postJobJobNamePlanHandler,
  postJobJobNameRevertHandler,
  getJobJobNameScaleHandler,
  postJobJobNameScaleHandler,
  postJobJobNameStableHandler,
  getJobJobNameSummaryHandler,
  getJobJobNameVersionsHandler,
} from '../routes'

export const jobHandler = new Hono()
  .get(
    '/job/:jobName',
    getJobJobNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/job/:jobName',
    postJobJobNameHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/job/:jobName',
    deleteJobJobNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/job/:jobName/allocations',
    getJobJobNameAllocationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/job/:jobName/deployment',
    getJobJobNameDeploymentHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/job/:jobName/deployments',
    getJobJobNameDeploymentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/job/:jobName/dispatch',
    postJobJobNameDispatchHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/job/:jobName/evaluate',
    postJobJobNameEvaluateHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/job/:jobName/evaluations',
    getJobJobNameEvaluationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/job/:jobName/periodic/force',
    postJobJobNamePeriodicForceHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/job/:jobName/plan',
    postJobJobNamePlanHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/job/:jobName/revert',
    postJobJobNameRevertHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/job/:jobName/scale',
    getJobJobNameScaleHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/job/:jobName/scale',
    postJobJobNameScaleHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/job/:jobName/stable',
    postJobJobNameStableHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/job/:jobName/summary',
    getJobJobNameSummaryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/job/:jobName/versions',
    getJobJobNameVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
