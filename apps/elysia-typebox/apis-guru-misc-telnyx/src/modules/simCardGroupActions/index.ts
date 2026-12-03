import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
  SIMCardGroupActionSchema,
} from '../../components/schemas'
import { SimCardGroupActionsModel } from './model'

export const simCardGroupActions = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
    SIMCardGroupAction: SIMCardGroupActionSchema,
  })
  .get('/sim_card_group_actions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimCardGroupActionsModel.SimCardGroupActionsGetQuery,
    response: {
      200: SimCardGroupActionsModel.SimCardGroupActionsGetResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['SIM Card Group Actions'],
      summary: 'List SIM card group actions',
      description:
        'This API allows listing a paginated collection a SIM card group actions. It allows to explore a collection of existing asynchronous operation using specific filters.',
      operationId: 'SimCardGroupActionsGet',
    },
  })
  .get('/sim_card_group_actions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardGroupActionsModel.SimCardGroupActionGetParams,
    response: { 200: SimCardGroupActionsModel.SimCardGroupActionGetResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Card Group Actions'],
      summary: 'Get SIM card group action details',
      description:
        'This API allows fetching detailed information about a SIM card group action resource to make follow-ups in an existing asynchronous operation.',
      operationId: 'SimCardGroupActionGet',
    },
  })
