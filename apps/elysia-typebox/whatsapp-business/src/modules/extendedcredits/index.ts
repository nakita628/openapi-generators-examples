import { Elysia } from 'elysia'
import { ExtendedcreditsModel } from './model'

export const extendedcredits = new Elysia().get(
  '/:Version/:Business-ID/extendedcredits',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: ExtendedcreditsModel.getCreditLinesParams,
    headers: ExtendedcreditsModel.getCreditLinesHeaders,
    response: { 200: ExtendedcreditsModel.getCreditLinesResponse200 },
    detail: {
      tags: ['Billing'],
      summary: 'Get credit lines',
      description:
        '- Endpoint reference: [Business > Extendedcredits](https://developers.facebook.com/docs/marketing-api/reference/extended-credit/)',
      operationId: 'getCreditLines',
      security: [{ bearerAuth: [] }],
    },
  },
)
