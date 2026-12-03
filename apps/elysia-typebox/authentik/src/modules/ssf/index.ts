import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  DeliveryMethodEnumSchema,
  EventsRequestedEnumSchema,
  GenericErrorSchema,
  IntentEnumSchema,
  PaginatedSSFStreamListSchema,
  PaginationSchema,
  PartialUserSchema,
  ProviderSchema,
  SSFProviderSchema,
  SSFStreamSchema,
  SSFStreamStatusEnumSchema,
  TokenSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SsfModel } from './model'

export const ssf = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    DeliveryMethodEnum: DeliveryMethodEnumSchema,
    EventsRequestedEnum: EventsRequestedEnumSchema,
    GenericError: GenericErrorSchema,
    IntentEnum: IntentEnumSchema,
    PaginatedSSFStreamList: PaginatedSSFStreamListSchema,
    Pagination: PaginationSchema,
    PartialUser: PartialUserSchema,
    Provider: ProviderSchema,
    SSFProvider: SSFProviderSchema,
    SSFStream: SSFStreamSchema,
    SSFStreamStatusEnum: SSFStreamStatusEnumSchema,
    Token: TokenSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/ssf/streams', ({ query }) => { throw new Error('Not implemented') }, {
    query: SsfModel.ssf_streams_listQuery,
    response: { 200: 'PaginatedSSFStreamList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['ssf'],
      description: 'SSFStream Viewset',
      operationId: 'ssf_streams_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/ssf/streams/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: SsfModel.ssf_streams_retrieveParams,
    response: { 200: 'SSFStream', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['ssf'],
      description: 'SSFStream Viewset',
      operationId: 'ssf_streams_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/ssf/streams/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: SsfModel.ssf_streams_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['ssf'],
      description: 'SSFStream Viewset',
      operationId: 'ssf_streams_destroy',
      security: [{ authentik: [] }],
    },
  })
