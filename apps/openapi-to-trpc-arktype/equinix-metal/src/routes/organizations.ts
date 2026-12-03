import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  CapacityListSchema,
  CreateOrganizationInterconnectionRequestSchema,
  DeviceListSchema,
  EventListSchema,
  FacilityListSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindOrganizationsPersonalParameterSchema,
  FirmwareSetListResponseSchema,
  InterconnectionListSchema,
  InterconnectionSchema,
  InvitationListSchema,
  InvitationRolesInnerSchema,
  InvitationSchema,
  InvoiceListSchema,
  OperatingSystemListSchema,
  OrganizationListSchema,
  OrganizationSchema,
  PaymentMethodListSchema,
  PaymentMethodSchema,
  PlanListSchema,
  ProjectCreateFromRootInputTypeSchema,
  ProjectListSchema,
  ProjectSchema,
  TransferRequestListSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure
    .input(
      type({
        'personal?': FindOrganizationsPersonalParameterSchema,
        'without_projects?': FindOrganizationsPersonalParameterSchema,
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(OrganizationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizations: t.procedure
    .input(
      type({
        'include?': 'string[]',
        'exclude?': 'string[]',
        'address?': AddressSchema,
        'billing_address?': AddressSchema,
        'customdata?': type({}),
        'description?': 'string',
        'enforce_2fa_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
        ),
        'logo?': type('string').describe(
          'The logo for the organization; must be base64-encoded image data',
        ),
        'name?': 'string',
        'twitter?': 'string',
        'website?': 'string',
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'address?': AddressSchema,
        'billing_address?': AddressSchema,
        'customdata?': type({}),
        'description?': 'string',
        'enforce_2fa_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
        ),
        'logo?': type('string').describe(
          'The logo for the organization; must be base64-encoded image data',
        ),
        'name?': 'string',
        'twitter?': 'string',
        'website?': 'string',
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganizationsIdCapacity: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(CapacityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdCapacityMetros: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(CapacityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdCustomdata: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganizationsIdDevices: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'search?': 'string',
        'categories?': type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
        'facility?': 'string',
        'hostname?': 'string',
        'reserved?': 'boolean',
        'tag?': 'string',
        'type?': 'string',
        'has_termination_time?': 'boolean',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(DeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdEvents: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdFacilities: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(FacilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdFirmwareSets: t.procedure
    .input(type({ id: 'string.uuid', 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(FirmwareSetListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdInvitations: t.procedure
    .input(
      type({
        'include?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        id: 'string.uuid',
      }),
    )
    .output(InvitationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdInvitations: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        invitee: 'string.email',
        'message?': 'string',
        'organization_id?': 'string.uuid',
        'projects_ids?': 'string.uuid[]',
        'roles?': type(InvitationRolesInnerSchema).array(),
      }),
    )
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdInvoices: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'status?': 'string',
      }),
    )
    .output(InvoiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOperatingSystems: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(OperatingSystemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdPaymentMethods: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(PaymentMethodListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdPaymentMethods: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'default?': 'boolean',
        name: 'string',
        nonce: 'string',
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdPlans: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(PlanListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdProjects: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': 'string',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(ProjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdProjects: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'customdata?': type({}),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe(
            'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
          ),
        'payment_method_id?': 'string.uuid',
        'type?': ProjectCreateFromRootInputTypeSchema,
        'tags?': 'string[]',
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdTransfers: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(TransferRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdConnections: t.procedure
    .input(type({ organization_id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(InterconnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdConnections: t.procedure
    .input(
      type({
        organization_id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        body: CreateOrganizationInterconnectionRequestSchema,
      }),
    )
    .output(InterconnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
