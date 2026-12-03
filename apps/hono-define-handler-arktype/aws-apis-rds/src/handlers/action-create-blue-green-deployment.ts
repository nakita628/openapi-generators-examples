import { Hono } from 'hono'
import {
  getActionCreateBlueGreenDeploymentHandler,
  postActionCreateBlueGreenDeploymentHandler,
} from '../routes'

export const actionCreateBlueGreenDeploymentHandler = new Hono()
  .get(
    '/#Action=CreateBlueGreenDeployment',
    getActionCreateBlueGreenDeploymentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateBlueGreenDeployment',
    postActionCreateBlueGreenDeploymentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
