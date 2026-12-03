import { Hono } from 'hono'
import {
  getDeploymentsHandler,
  postDeploymentsHandler,
  getDeploymentsDeploymentOwnerDeploymentNameHandler,
  deleteDeploymentsDeploymentOwnerDeploymentNameHandler,
  patchDeploymentsDeploymentOwnerDeploymentNameHandler,
  postDeploymentsDeploymentOwnerDeploymentNamePredictionsHandler,
} from '../routes'

export const deploymentsHandler = new Hono()
  .get(
    '/deployments',
    getDeploymentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deployments',
    postDeploymentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deployments/:deployment_owner/:deployment_name',
    getDeploymentsDeploymentOwnerDeploymentNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/deployments/:deployment_owner/:deployment_name',
    deleteDeploymentsDeploymentOwnerDeploymentNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/deployments/:deployment_owner/:deployment_name',
    patchDeploymentsDeploymentOwnerDeploymentNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deployments/:deployment_owner/:deployment_name/predictions',
    postDeploymentsDeploymentOwnerDeploymentNamePredictionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
