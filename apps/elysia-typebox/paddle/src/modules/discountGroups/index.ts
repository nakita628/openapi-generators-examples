import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  CreatedAtSchema,
  DiscountGroupSchema,
  DiscountGroupCreateSchema,
  DiscountGroupIdSchema,
  DiscountGroupUpdateSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  ExternalIdSchema,
  ImportMetaSchema,
  MetaSchema,
  PaginatedMetaSchema,
  PaginationSchema,
  StatusSchema,
  UpdatedAtSchema,
} from '../../components/schemas'
import { DiscountGroupsModel } from './model'

export const discountGroups = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    CreatedAt: CreatedAtSchema,
    DiscountGroup: DiscountGroupSchema,
    DiscountGroupCreate: DiscountGroupCreateSchema,
    DiscountGroupId: DiscountGroupIdSchema,
    DiscountGroupUpdate: DiscountGroupUpdateSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    ExternalId: ExternalIdSchema,
    ImportMeta: ImportMetaSchema,
    Meta: MetaSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
    Status: StatusSchema,
    UpdatedAt: UpdatedAtSchema,
  })
  .get('/discount-groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DiscountGroupsModel.listDiscountGroupsQuery,
    headers: DiscountGroupsModel.listDiscountGroupsHeaders,
    response: { 200: DiscountGroupsModel.listDiscountGroupsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Discount groups'],
      summary: 'List discount groups',
      description:
        'Returns a paginated list of discount groups. Use the query parameters to page through results.',
      operationId: 'list-discount-groups',
    },
  })
  .post('/discount-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiscountGroupCreate',
    response: { 201: DiscountGroupsModel.createDiscountGroupResponse201, default: 'ErrorResponse' },
    detail: {
      tags: ['Discount groups'],
      summary: 'Create a discount group',
      description:
        'Creates a new discount group.\n\nIf successful, your response includes a copy of the new discount group entity.',
      operationId: 'create-discount-group',
    },
  })
  .get('/discount-groups/:discount_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DiscountGroupsModel.getDiscountGroupParams,
    response: { 200: DiscountGroupsModel.getDiscountGroupResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Discount groups'],
      summary: 'Get a discount group',
      description: 'Returns a discount group using its ID.',
      operationId: 'get-discount-group',
    },
  })
  .patch('/discount-groups/:discount_group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DiscountGroupsModel.updateDiscountGroupParams,
    body: 'DiscountGroupUpdate',
    response: { 200: DiscountGroupsModel.updateDiscountGroupResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Discount groups'],
      summary: 'Update a discount group',
      description:
        'Updates a discount group using its ID.\n\nIf successful, your response includes a copy of the updated discount group entity.',
      operationId: 'update-discount-group',
    },
  })
