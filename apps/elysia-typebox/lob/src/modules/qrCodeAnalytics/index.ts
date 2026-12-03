import { Elysia, t } from 'elysia'
import { DateFilterSchema } from '../../components/schemas'
import { QrCodeAnalyticsModel } from './model'

export const qrCodeAnalytics = new Elysia()
  .model({ DateFilter: DateFilterSchema })
  .get('/qr_code_analytics', ({ query }) => { throw new Error('Not implemented') }, {
    query: QrCodeAnalyticsModel.qr_codes_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['QR Codes'],
      summary: 'List',
      description:
        'Returns a list of your QR codes. The QR codes are returned sorted by scan date, with the most recently scanned QR codes appearing first.',
      operationId: 'qr_codes_list',
    },
  })
