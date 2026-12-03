import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { TargetIdsSchema, ActionsResponse } from '../components'

export const targetActionsHandler = new Hono().post(
  '/target-actions/',
  describeRoute({
    responses: { '200': ActionsResponse },
    summary: 'Available actions for the selected targets',
    tags: ['Account'],
  }),
  validator('json', TargetIdsSchema),
  (c) => { throw new Error('Not implemented') },
)
