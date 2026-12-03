import { Hono } from 'hono'
import {
  postSeldonNamespaceDeploymentApiV10FeedbackHandler,
  postSeldonNamespaceDeploymentApiV10PredictionsHandler,
} from '../routes'

export const seldonHandler = new Hono()
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/feedback',
    postSeldonNamespaceDeploymentApiV10FeedbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/predictions',
    postSeldonNamespaceDeploymentApiV10PredictionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
