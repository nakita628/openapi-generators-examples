import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { PlanListResponse } from '../components'

export const plansHandler = new Hono().get(
  '/plans/',
  describeRoute({
    responses: { '200': PlanListResponse },
    security: [],
    summary: 'Subscription plans',
    tags: ['Plan'],
  }),
  (c) => { throw new Error('Not implemented') },
)
