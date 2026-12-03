import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { BalloonStatsResponseSchema } from '../components'

export const vmBalloonStatsHandler = new Hono().get(
  '/vm.balloon-stats',
  describeRoute({
    summary: 'Get cached statistics from the virtio-balloon device',
    responses: {
      '200': {
        description: 'Most recently reported virtio-balloon statistics',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BalloonStatsResponseSchema)),
          },
        },
      },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
      '500': {
        description:
          'The statistics could not be retrieved, e.g. the statistics feature was not negotiated with the guest driver.',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
