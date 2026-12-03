import { Elysia, t } from 'elysia'
import { ConfigExternalPriceSourceRequestSchema } from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({ ConfigExternalPriceSourceRequest: ConfigExternalPriceSourceRequestSchema })
  .put('/config', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ConfigModel.ConfigExternalPriceSourceQuery,
    headers: ConfigModel.ConfigExternalPriceSourceHeaders,
    body: 'ConfigExternalPriceSourceRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Pricing Hub Prices'],
      summary: 'Configure External Price Source',
      description:
        'This route facilitates setting up an external price source in Pricing Hub. It also allows you to activate or deactivate that source in a given account. \r\n\r\n>ℹ️ This feature is in closed beta, available only for selected customers. If you have any questions, contact our [Support](https://support.vtex.com/hc/en-us/requests). ',
      operationId: 'ConfigExternalPriceSource',
    },
  })
