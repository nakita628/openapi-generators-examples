import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  MobileOperatorNetworkSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { MobileOperatorNetworksModel } from './model'

export const mobileOperatorNetworks = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    MobileOperatorNetwork: MobileOperatorNetworkSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/mobile_operator_networks', ({ query }) => { throw new Error('Not implemented') }, {
    query: MobileOperatorNetworksModel.MobileOperatorNetworksGetQuery,
    response: {
      200: MobileOperatorNetworksModel.MobileOperatorNetworksGetResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Mobile Operator Networks'],
      summary: 'List mobile operator networks',
      description:
        "Telnyx has a set of GSM mobile operators partners that are available through our mobile network roaming. This resource is entirely managed by Telnyx and may change over time. That means that this resource won't allow any write operations for it. Still, it's available so it can be used as a support resource that can be related to other resources or become a configuration option.",
      operationId: 'MobileOperatorNetworksGet',
    },
  })
