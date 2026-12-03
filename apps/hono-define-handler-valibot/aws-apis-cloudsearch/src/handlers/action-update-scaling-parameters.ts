import { Hono } from 'hono'
import {
  getActionUpdateScalingParametersHandler,
  postActionUpdateScalingParametersHandler,
} from '../routes'

export const actionUpdateScalingParametersHandler = new Hono()
  .get(
    '/#Action=UpdateScalingParameters',
    getActionUpdateScalingParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateScalingParameters',
    postActionUpdateScalingParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
