import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationMetaSchema,
  PortingOrderSchema,
  PortingOrderStatusSchema,
  PortingOrdersActivationJobSchema,
  PortingOrdersCommentSchema,
  PortingOrdersExceptionTypeSchema,
} from '../../components/schemas'

export const PortingOrdersModel = {
  listPortingOrdersQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    include_phone_numbers: t.Optional(t.Boolean({ default: true })),
    'filter[status]': t.Optional(PortingOrderStatusSchema),
    'filter[customer_reference]': t.Optional(t.String()),
    'filter[phone_numbers][country_code]': t.Optional(t.String()),
    'filter[phone_numbers][carrier_name]': t.Optional(t.String()),
    'filter[misc][type]': t.Optional(
      t.UnionEnum(['full', 'partial'], {
        example: 'full',
        description:
          "A port can be either 'full' or 'partial'. When type is 'full' the other attributes should be omitted.",
        default: undefined,
      }),
    ),
    'filter[end_user][admin][entity_name]': t.Optional(t.String()),
    'filter[end_user][admin][auth_person_name]': t.Optional(t.String()),
    'filter[activation_settings][fast_port_eligible]': t.Optional(t.Boolean()),
    'filter[activation_settings][foc_datetime_requested][gt]': t.Optional(t.String()),
    'filter[activation_settings][foc_datetime_requested][lt]': t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(
        [
          'created_at',
          '-created_at',
          'activation_settings.foc_datetime_requested',
          '-activation_settings.foc_datetime_requested',
        ],
        { example: 'created_at', default: undefined },
      ),
    ),
  }),
  listPortingOrdersResponse200: t.Object({
    data: t.Optional(t.Array(PortingOrderSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createPortingOrderResponse201: t.Object({ data: t.Optional(t.Array(PortingOrderSchema)) }),
  listPortingOrdersExceptionTypesResponse200: t.Object({
    data: t.Optional(t.Array(PortingOrdersExceptionTypeSchema)),
  }),
  getPortingOrderParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getPortingOrderQuery: t.Object({
    include_phone_numbers: t.Optional(t.Boolean({ default: true })),
  }),
  getPortingOrderResponse200: t.Object({
    data: t.Optional(PortingOrderSchema),
    meta: t.Optional(
      t.Object({
        phone_numbers_url: t.Optional(
          t.String({
            example:
              '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
            description: 'Link to list all phone numbers',
          }),
        ),
      }),
    ),
  }),
  deletePortingOrderParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deletePortingOrderResponse200: t.Object({
    data: t.Optional(PortingOrderSchema),
    meta: t.Optional(
      t.Object({
        phone_numbers_url: t.Optional(
          t.String({
            example:
              '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
            description: 'Link to list all phone numbers',
          }),
        ),
      }),
    ),
  }),
  updatePortingOrderParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updatePortingOrderResponse200: t.Object({
    data: t.Optional(PortingOrderSchema),
    meta: t.Optional(
      t.Object({
        phone_numbers_url: t.Optional(
          t.String({
            example:
              '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
            description: 'Link to list all phone numbers',
          }),
        ),
      }),
    ),
  }),
  activatePortingOrderParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  activatePortingOrderResponse202: t.Object({ data: t.Optional(PortingOrdersActivationJobSchema) }),
  cancelPortingOrderParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  cancelPortingOrderResponse200: t.Object({
    data: t.Optional(PortingOrderSchema),
    meta: t.Optional(
      t.Object({
        phone_numbers_url: t.Optional(
          t.String({
            example:
              '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
            description: 'Link to list all phone numbers',
          }),
        ),
      }),
    ),
  }),
  confirmPortingOrderParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  confirmPortingOrderResponse200: t.Object({
    data: t.Optional(PortingOrderSchema),
    meta: t.Optional(
      t.Object({
        phone_numbers_url: t.Optional(
          t.String({
            example:
              '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
            description: 'Link to list all phone numbers',
          }),
        ),
      }),
    ),
  }),
  listPortingOrdersActivationJobsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listPortingOrdersActivationJobsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listPortingOrdersActivationJobsResponse200: t.Object({
    data: t.Optional(t.Array(PortingOrdersActivationJobSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  getPortingOrdersActivationJobParams: t.Object({
    id: t.String({ format: 'uuid' }),
    activationJobId: t.String({ format: 'uuid' }),
  }),
  getPortingOrdersActivationJobResponse200: t.Object({
    data: t.Optional(PortingOrdersActivationJobSchema),
  }),
  listPortingOrdersCommentsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listPortingOrdersCommentsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listPortingOrdersCommentsResponse200: t.Object({
    data: t.Optional(t.Array(PortingOrdersCommentSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createPortingOrderCommentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  createPortingOrderCommentResponse201: t.Object({ data: t.Optional(PortingOrdersCommentSchema) }),
  getPortingOrderLOATemplateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type PortingOrdersModel = {
  [k in keyof typeof PortingOrdersModel]: UnwrapSchema<(typeof PortingOrdersModel)[k]>
}
