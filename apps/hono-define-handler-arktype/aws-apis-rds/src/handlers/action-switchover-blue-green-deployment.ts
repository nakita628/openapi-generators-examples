import { Hono } from 'hono'
import {
  getActionSwitchoverBlueGreenDeploymentHandler,
  postActionSwitchoverBlueGreenDeploymentHandler,
} from '../routes'

export const actionSwitchoverBlueGreenDeploymentHandler = new Hono()
  .get(
    '/#Action=SwitchoverBlueGreenDeployment',
    getActionSwitchoverBlueGreenDeploymentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SwitchoverBlueGreenDeployment',
    postActionSwitchoverBlueGreenDeploymentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
