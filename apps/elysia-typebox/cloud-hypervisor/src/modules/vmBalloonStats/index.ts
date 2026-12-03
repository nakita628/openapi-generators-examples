import { Elysia, t } from 'elysia'
import { BalloonStatsSchema, BalloonStatsResponseSchema } from '../../components/schemas'
import { VmBalloonStatsModel } from './model'

export const vmBalloonStats = new Elysia()
  .model({ BalloonStats: BalloonStatsSchema, BalloonStatsResponse: BalloonStatsResponseSchema })
  .get('/vm.balloon-stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BalloonStatsResponse', 409: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary: 'Get cached statistics from the virtio-balloon device',
      operationId: 'getVm.balloonStats',
    },
  })
