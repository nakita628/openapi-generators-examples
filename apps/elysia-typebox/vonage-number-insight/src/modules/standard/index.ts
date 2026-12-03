import { Elysia } from 'elysia'
import {
  NiBasicStatusSchema,
  NiCallerIdentitySchema,
  NiCurrentCarrierPropertiesSchema,
  NiInitialCarrierPropertiesSchema,
  NiResponseJsonBasicSchema,
  NiResponseJsonStandardSchema,
} from '../../components/schemas'
import { StandardModel } from './model'

export const standard = new Elysia()
  .model({
    NiBasicStatus: NiBasicStatusSchema,
    NiCallerIdentity: NiCallerIdentitySchema,
    NiCurrentCarrierProperties: NiCurrentCarrierPropertiesSchema,
    NiInitialCarrierProperties: NiInitialCarrierPropertiesSchema,
    NiResponseJsonBasic: NiResponseJsonBasicSchema,
    NiResponseJsonStandard: NiResponseJsonStandardSchema,
  })
  .get('/standard/:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StandardModel.getNumberInsightStandardParams,
    query: StandardModel.getNumberInsightStandardQuery,
    response: { 200: StandardModel.getNumberInsightStandardResponse200 },
    detail: {
      tags: [],
      summary: 'Standard Number Insight',
      description:
        'Provides [standard number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
      operationId: 'getNumberInsightStandard',
    },
  })
