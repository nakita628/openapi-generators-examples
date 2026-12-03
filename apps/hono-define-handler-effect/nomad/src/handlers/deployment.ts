import { Hono } from 'hono'
import {
  getDeploymentDeploymentIDHandler,
  postDeploymentAllocationHealthDeploymentIDHandler,
  getDeploymentAllocationsDeploymentIDHandler,
  postDeploymentFailDeploymentIDHandler,
  postDeploymentPauseDeploymentIDHandler,
  postDeploymentPromoteDeploymentIDHandler,
  postDeploymentUnblockDeploymentIDHandler,
} from '../routes'

export const deploymentHandler = new Hono()
  .get(
    '/deployment/:deploymentID',
    getDeploymentDeploymentIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deployment/allocation-health/:deploymentID',
    postDeploymentAllocationHealthDeploymentIDHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/deployment/allocations/:deploymentID',
    getDeploymentAllocationsDeploymentIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deployment/fail/:deploymentID',
    postDeploymentFailDeploymentIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deployment/pause/:deploymentID',
    postDeploymentPauseDeploymentIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deployment/promote/:deploymentID',
    postDeploymentPromoteDeploymentIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deployment/unblock/:deploymentID',
    postDeploymentUnblockDeploymentIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
