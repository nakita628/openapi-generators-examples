import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  tbValidator('param', Type.Object({ 'service-name': Type.String() })),
  tbValidator(
    'json',
    Type.Object({
      period: Type.Optional(
        Type.Union(
          [
            Type.Literal('hour'),
            Type.Literal('week'),
            Type.Literal('year'),
            Type.Literal('month'),
            Type.Literal('day'),
          ],
          { description: 'Metrics time period (default: hour)' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
