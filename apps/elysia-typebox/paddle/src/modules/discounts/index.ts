import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  CreatedAtSchema,
  CurrencyCodeSchema,
  CustomDataSchema,
  DiscountSchema,
  DiscountCodeSchema,
  DiscountCreateSchema,
  DiscountGroupSchema,
  DiscountGroupIdSchema,
  DiscountIdSchema,
  DiscountIncludesSchema,
  DiscountModeSchema,
  DiscountRestrictToSchema,
  DiscountStatusSchema,
  DiscountTypeSchema,
  DiscountUpdateSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  ExternalIdSchema,
  ImportMetaSchema,
  MetaSchema,
  PaginatedMetaSchema,
  PaginationSchema,
  StatusSchema,
  TimestampSchema,
  UpdatedAtSchema,
} from '../../components/schemas'
import { DiscountsModel } from './model'

export const discounts = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    CreatedAt: CreatedAtSchema,
    CurrencyCode: CurrencyCodeSchema,
    CustomData: CustomDataSchema,
    Discount: DiscountSchema,
    DiscountCode: DiscountCodeSchema,
    DiscountCreate: DiscountCreateSchema,
    DiscountGroup: DiscountGroupSchema,
    DiscountGroupId: DiscountGroupIdSchema,
    DiscountId: DiscountIdSchema,
    DiscountIncludes: DiscountIncludesSchema,
    DiscountMode: DiscountModeSchema,
    DiscountRestrictTo: DiscountRestrictToSchema,
    DiscountStatus: DiscountStatusSchema,
    DiscountType: DiscountTypeSchema,
    DiscountUpdate: DiscountUpdateSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    ExternalId: ExternalIdSchema,
    ImportMeta: ImportMetaSchema,
    Meta: MetaSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
    Status: StatusSchema,
    Timestamp: TimestampSchema,
    UpdatedAt: UpdatedAtSchema,
  })
  .get('/discounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DiscountsModel.listDiscountsQuery,
    headers: DiscountsModel.listDiscountsHeaders,
    response: { 200: DiscountsModel.listDiscountsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Discounts'],
      summary: 'List discounts',
      description:
        'Returns a paginated list of discounts. Use the query parameters to page through results.\n\nBy default, Paddle returns discounts that are `active`. Use the `status` query parameter to return discounts that are archived.',
      operationId: 'list-discounts',
    },
  })
  .post('/discounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiscountCreate',
    response: { 201: DiscountsModel.createDiscountResponse201, default: 'ErrorResponse' },
    detail: {
      tags: ['Discounts'],
      summary: 'Create a discount',
      description:
        'Creates a new discount.\n\nIf successful, your response includes a copy of the new discount entity.',
      operationId: 'create-discount',
    },
  })
  .get('/discounts/:discount_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscountsModel.getDiscountParams,
    query: DiscountsModel.getDiscountQuery,
    response: { 200: DiscountsModel.getDiscountResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Discounts'],
      summary: 'Get a discount',
      description: 'Returns a discount using its ID.',
      operationId: 'get-discount',
    },
  })
  .patch('/discounts/:discount_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DiscountsModel.updateDiscountParams,
    body: 'DiscountUpdate',
    response: { 200: DiscountsModel.updateDiscountResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Discounts'],
      summary: 'Update a discount',
      description:
        'Updates a discount using its ID.\n\nIf successful, your response includes a copy of the updated discount entity.\n\nTo update a checkout recovery discount, configure your checkout recovery settings in the dashboard.',
      operationId: 'update-discount',
    },
  })
