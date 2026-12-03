import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[name][starts_with]': z
        .string()
        .meta({ examples: ['AT'] })
        .exactOptional(),
      'filter[name][contains]': z
        .string()
        .meta({ examples: ['T&T'] })
        .exactOptional(),
      'filter[name][ends_with]': z
        .string()
        .meta({ examples: ['T'] })
        .exactOptional(),
      'filter[country_code]': z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      'filter[mcc]': z
        .string()
        .meta({ examples: ['310'] })
        .exactOptional(),
      'filter[mnc]': z
        .string()
        .meta({ examples: ['410'] })
        .exactOptional(),
      'filter[tadig]': z
        .string()
        .meta({ examples: ['USACG'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
