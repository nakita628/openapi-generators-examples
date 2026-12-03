import { Hono } from 'hono'
import {
  getActionDeleteBlueGreenDeploymentHandler,
  postActionDeleteBlueGreenDeploymentHandler,
} from '../routes'

export const actionDeleteBlueGreenDeploymentHandler = new Hono()
  .get(
    '/#Action=DeleteBlueGreenDeployment',
    getActionDeleteBlueGreenDeploymentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteBlueGreenDeployment',
    postActionDeleteBlueGreenDeploymentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
