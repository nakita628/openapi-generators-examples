import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatePortingOrderSchema,
  PaginationMetaSchema,
  PortingEndUserSchema,
  PortingOrderMiscSchema,
  PortingOrderPhoneNumberConfigurationSchema,
  PortingOrderSchema,
  PortingOrderStatusSchema,
  PortingOrderTypeSchema,
  PortingOrderUserFeedbackSchema,
  PortingOrdersActivationJobSchema,
  PortingOrdersCommentSchema,
  PortingOrdersExceptionTypeSchema,
  UpdatePortingOrderRequirementSchema,
} from '../components'

const t = initTRPC.create()

export const portingOrdersRouter = t.router({
  getPortingOrders: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'include_phone_numbers?': 'boolean',
        'filter[status]?': PortingOrderStatusSchema,
        'filter[customer_reference]?': 'string',
        'filter[phone_numbers][country_code]?': 'string',
        'filter[phone_numbers][carrier_name]?': 'string',
        'filter[misc][type]?': PortingOrderTypeSchema,
        'filter[end_user][admin][entity_name]?': 'string',
        'filter[end_user][admin][auth_person_name]?': 'string',
        'filter[activation_settings][fast_port_eligible]?': 'boolean',
        'filter[activation_settings][foc_datetime_requested][gt]?': 'string',
        'filter[activation_settings][foc_datetime_requested][lt]?': 'string',
        'sort?':
          "'created_at' | '-created_at' | 'activation_settings.foc_datetime_requested' | '-activation_settings.foc_datetime_requested'",
      }),
    )
    .output(type({ 'data?': type(PortingOrderSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrders: t.procedure
    .input(CreatePortingOrderSchema)
    .output(type({ 'data?': type(PortingOrderSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersExceptionTypes: t.procedure
    .output(type({ 'data?': type(PortingOrdersExceptionTypeSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersId: t.procedure
    .input(type({ id: 'string.uuid', 'include_phone_numbers?': 'boolean' }))
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePortingOrdersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPortingOrdersId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'activation_settings?': type({
          'foc_datetime_requested?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ISO 8601 formatted Date/Time requested for the FOC date'),
        }),
        'customer_reference?': 'string',
        'end_user?': PortingEndUserSchema,
        'misc?': PortingOrderMiscSchema,
        'phone_number_configuration?': PortingOrderPhoneNumberConfigurationSchema,
        'requirements?': type(UpdatePortingOrderRequirementSchema)
          .array()
          .describe('List of requirements for porting numbers.'),
        'user_feedback?': PortingOrderUserFeedbackSchema,
        'webhook_url?': 'string.url',
      }),
    )
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrdersIdActionsActivate: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': PortingOrdersActivationJobSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrdersIdActionsCancel: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrdersIdActionsConfirm: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersIdActivationJobs: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({
        'data?': type(PortingOrdersActivationJobSchema).array(),
        'meta?': PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersIdActivationJobsActivationJobId: t.procedure
    .input(type({ id: 'string.uuid', activationJobId: 'string.uuid' }))
    .output(type({ 'data?': PortingOrdersActivationJobSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersIdComments: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'data?': type(PortingOrdersCommentSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrdersIdComments: t.procedure
    .input(type({ id: 'string.uuid', 'body?': 'string' }))
    .output(type({ 'data?': PortingOrdersCommentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersIdLoaTemplate: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
