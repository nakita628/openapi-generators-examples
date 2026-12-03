import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GenericErrorResponseResponse,
  SearchMobileOperatorNetworksResponseResponse,
} from '../components'

export const mobileOperatorNetworksHandler = new Hono().get(
  '/mobile_operator_networks',
  describeRoute({
    description:
      "Telnyx has a set of GSM mobile operators partners that are available through our mobile network roaming. This resource is entirely managed by Telnyx and may change over time. That means that this resource won't allow any write operations for it. Still, it's available so it can be used as a support resource that can be related to other resources or become a configuration option.",
    operationId: 'MobileOperatorNetworksGet',
    responses: {
      '200': SearchMobileOperatorNetworksResponseResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'List mobile operator networks',
    tags: ['Mobile Operator Networks'],
  }),
  validator(
    'query',
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[name][starts_with]?': 'string',
      'filter[name][contains]?': 'string',
      'filter[name][ends_with]?': 'string',
      'filter[country_code]?': 'string',
      'filter[mcc]?': 'string',
      'filter[mnc]?': 'string',
      'filter[tadig]?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
