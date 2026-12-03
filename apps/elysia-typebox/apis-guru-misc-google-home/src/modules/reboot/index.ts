import { Elysia, t } from 'elysia'
import { RebootandFactoryResetRequestSchema } from '../../components/schemas'
import { RebootModel } from './model'

export const reboot = new Elysia()
  .model({ RebootandFactoryResetRequest: RebootandFactoryResetRequestSchema })
  .post('/reboot', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RebootandFactoryResetRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Device Settings'],
      summary: 'Reboot and Factory Reset',
      description:
        'This can simply reboot the device (`params: "now"`) or factory reset the device (`params: "fdr"`).',
      operationId: 'RebootandFactoryReset',
    },
  })
