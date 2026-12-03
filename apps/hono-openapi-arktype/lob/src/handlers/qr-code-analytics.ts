import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DateFilterSchema } from '../components'

export const qrCodeAnalyticsHandler = new Hono().get(
  '/qr_code_analytics',
  describeRoute({
    operationId: 'qr_codes_list',
    summary: 'List',
    description:
      'Returns a list of your QR codes. The QR codes are returned sorted by scan date, with the most recently scanned QR codes appearing first.',
    tags: ['QR Codes'],
    responses: {
      '200': {
        description: 'Returns a list of QR Codes and their analytics.',
        content: { $ref: '#/components/mediaTypes/all_qr_codes' },
      },
    },
  }),
  validator(
    'query',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_created?': DateFilterSchema,
      'scanned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'resource_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('unknown[]').and(type('unknown[] <= 100')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
