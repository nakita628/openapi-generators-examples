import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressInputModelSchema,
  AddressUpdateModelSchema,
  AppointmentListViewModelSchema,
  AppointmentReminderViewModelSchema,
  AppointmentRemindersInputModelSchema,
  AppointmentViewModelSchema,
  AuthorizedCompanyListViewModelSchema,
  AvailabilityInputModelSchema,
  BusinessDefaultsUpdateModelSchema,
  BusinessHoursUpdateModelSchema,
  BusinessPermissionListViewModelSchema,
  BusinessServiceListViewModelSchema,
  BusinessServiceViewModelSchema,
  BusinessUserInputModelSchema,
  BusinessUserListViewModelSchema,
  BusinessUserViewModelSchema,
  CalendarAuthViewModelSchema,
  CalendarBlockListViewModelSchema,
  CalendarBlockViewModelSchema,
  CompanyDomainInputModelSchema,
  CompanyDomainListViewModelSchema,
  CompanyDomainViewModelSchema,
  CompanyInputModelSchema,
  CompanyUpdateModelSchema,
  CompanyViewModelSchema,
  ContactInputModelSchema,
  ContactUpdateModelSchema,
  ContentResultSchema,
  CustomFieldInputModelSchema,
  CustomFieldUpdateModelSchema,
  CustomerListViewModelSchema,
  CustomerPrivacyViewModelSchema,
  CustomerViewModelSchema,
  EmailTemplateListViewModelSchema,
  GoogleServiceAccountCredsSchema,
  LocationInputModelSchema,
  LocationListViewModelSchema,
  LocationViewModelSchema,
  LocationsInputModelSchema,
  MasterEmailTemplateSettingsViewModelSchema,
  MasterTemplateSettingsInputModelSchema,
  OnlineSettingsUpdateModelSchema,
  RegionInputModelSchema,
  RegionListViewModelSchema,
  RegionViewModelSchema,
  RepeatInputModelSchema,
  RepeatUpdateModelSchema,
  ResourceAllocationListViewModelSchema,
  ResourceAllocationViewModelSchema,
  ResourceAvailabilityViewModelSchema,
  ResourceBlockListViewModelSchema,
  ResourceBlockViewModelSchema,
  ResourceBulkUpdateModelSchema,
  ResourceGroupInputModelSchema,
  ResourceGroupListViewModelSchema,
  ResourceGroupViewModelSchema,
  ResourceInputModelSchema,
  ResourceListViewModelSchema,
  ResourceOptionsInputModelSchema,
  ResourceOptionsUpdateModelSchema,
  ResourceViewModelSchema,
  ScheduleInputModelSchema,
  ScheduleListViewModelSchema,
  ScheduleViewModelSchema,
  ServiceAllocationInputModelSchema,
  ServiceAllocationListViewModelSchema,
  ServiceAllocationViewModelSchema,
  ServiceAvailabilityViewModelSchema,
  ServiceBlockListViewModelSchema,
  ServiceBlockViewModelSchema,
  ServiceCalendarInputModelSchema,
  ServiceCalendarViewModelSchema,
  ServiceFeesUpdateModelSchema,
  ServiceGroupInputModelSchema,
  ServiceGroupListViewModelSchema,
  ServiceGroupViewModelSchema,
  ServiceInputModelSchema,
  ServiceListViewModelSchema,
  ServiceOptionsUpdateModelSchema,
  ServiceSettingsUpdateModelSchema,
  ServiceViewModelSchema,
  SystemTimezoneViewModelSchema,
  TimezoneViewModelSchema,
  WeekDayInputModelSchema,
} from '../components'

const t = initTRPC.create()

export const setupRouter = t.router({
  getSetupV1Appointments: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'email?': 'string',
        'lastname?': 'string',
        'serviceId?': 'string',
        'calendarId?': 'string',
        'resourceId?': 'string',
        'customerId?': 'string',
        'serviceAllocationId?': 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': 'string',
        'bookedBy?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AppointmentListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1AppointmentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AppointmentViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1AppointmentsIdReassignResourceResourceId: t.procedure
    .input(type({ id: 'string', resourceId: 'string' }))
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Businessusers: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'email?': 'string',
        'role?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BusinessUserListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Businessusers: t.procedure
    .input(BusinessUserInputModelSchema)
    .output(BusinessUserViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersPermissions: t.procedure
    .input(
      type({
        'role?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BusinessPermissionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersEmailCompanies: t.procedure
    .input(
      type({
        email: 'string',
        'searchText?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AuthorizedCompanyListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersId: t.procedure
    .input(type({ id: 'string' }))
    .output(BusinessUserViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1BusinessusersId: t.procedure
    .input(
      type({
        id: 'string',
        'email?': 'string | null',
        'name?': 'string | null',
        'resourceId?': 'string | null',
        'role?': 'string | null',
        'sendRegistrationInvite?': 'boolean',
      }),
    )
    .output(BusinessUserViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1BusinessusersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSetupV1Calendars: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'deleted?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ScheduleListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Calendars: t.procedure
    .input(ScheduleInputModelSchema)
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsBlockId: t.procedure
    .input(
      type({
        id: 'string',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'reason?': 'string | null',
        'repeat?': RepeatInputModelSchema,
        'repeats?': 'boolean | null',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(CalendarBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CalendarsBlockId: t.procedure
    .input(type({ id: 'string' }))
    .output(CalendarBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsBlocksId: t.procedure
    .input(type({ id: 'string' }))
    .output(CalendarBlockViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ScheduleViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsId: t.procedure
    .input(
      type({
        id: 'string',
        'availability?': AvailabilityInputModelSchema,
        'bookingsPerSlot?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'locationId?': 'string | null',
        'name?': 'string | null',
        'resourceGroupId?': 'string | null',
        'type?': 'string | null',
      }),
    )
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CalendarsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CalendarsIdBlock: t.procedure
    .input(
      type({
        id: 'string',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'reason?': 'string | null',
        'repeat?': RepeatInputModelSchema,
        'repeats?': 'boolean | null',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsIdBlocks: t.procedure
    .input(
      type({
        id: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CalendarBlockListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsIdRecover: t.procedure
    .input(type({ id: 'string' }))
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsIdServices: t.procedure
    .input(
      type({
        id: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Companies: t.procedure.output(CompanyViewModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSetupV1Companies: t.procedure
    .input(CompanyUpdateModelSchema)
    .output(CompanyViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Companies: t.procedure
    .input(CompanyInputModelSchema)
    .output(CompanyViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesDomains: t.procedure.output(CompanyDomainListViewModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSetupV1CompaniesDomains: t.procedure
    .input(CompanyDomainInputModelSchema)
    .output(CompanyDomainViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesDomainsId: t.procedure
    .input(type({ id: 'string' }))
    .output(CompanyDomainViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CompaniesDomainsId: t.procedure
    .input(type({ id: 'string', 'domain?': 'string | null' }))
    .output(CompanyDomainViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesDomainsId: t.procedure
    .input(type({ id: 'string' }))
    .output(CompanyDomainViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesEmailTemplates: t.procedure
    .output(EmailTemplateListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesEmailTemplatesMaster: t.procedure
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CompaniesEmailTemplatesMaster: t.procedure
    .input(MasterTemplateSettingsInputModelSchema)
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesEmailTemplatesMaster: t.procedure
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesEmailTemplatesTemplateName: t.procedure
    .input(type({ templateName: 'string' }))
    .output(ContentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesRegions: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(RegionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CompaniesRegions: t.procedure
    .input(RegionInputModelSchema)
    .output(RegionViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesRegionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(RegionViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CompaniesRegionsId: t.procedure
    .input(type({ id: 'string', 'name?': 'string | null' }))
    .output(RegionViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesRegionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(RegionViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesTimezonesDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(TimezoneViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Customers: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'groupId?': 'string',
        'email?': 'string',
        'lastname?': 'string',
        'deleted?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CustomerListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CustomersId: t.procedure
    .input(type({ id: 'string' }))
    .output(CustomerViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CustomersIdPrivacy: t.procedure
    .input(type({ id: 'string' }))
    .output(CustomerPrivacyViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Locations: t.procedure
    .input(
      type({
        'name?': 'string',
        'serviceId?': 'string',
        'friendlyId?': 'string',
        'deleted?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(LocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Locations: t.procedure
    .input(LocationInputModelSchema)
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsBulk: t.procedure
    .input(LocationsInputModelSchema)
    .output(type(LocationViewModelSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsServicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(BusinessServiceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsServicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(LocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsId: t.procedure
    .input(
      type({
        id: 'string',
        'removeRegion?': 'boolean',
        'address?': AddressUpdateModelSchema,
        'adminEmail?': 'string | null',
        'adminName?': 'string | null',
        'appointmentReminders?': AppointmentRemindersInputModelSchema,
        'businessHours?': BusinessHoursUpdateModelSchema,
        'defaults?': BusinessDefaultsUpdateModelSchema,
        'email?': 'string | null',
        'fax?': 'string | null',
        'friendlyId?': 'string | null',
        'name?': 'string | null',
        'phone?': 'string | null',
        'regionId?': 'string | null',
        'settings?': OnlineSettingsUpdateModelSchema,
        'timezoneName?': 'string | null',
        'website?': 'string | null',
      }),
    )
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdAppointmentreminders: t.procedure
    .input(type({ id: 'string' }))
    .output(AppointmentReminderViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdAppointmentreminders: t.procedure
    .input(
      type({
        id: 'string',
        'emailFirstReminder?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'emailFirstReminderInterval?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'emailSecondReminder?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'emailSecondReminderInterval?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'smsFirstReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'smsFirstReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'smsSecondReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'smsSecondReminderInterval?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdDeleteallimages: t.procedure
    .input(type({ id: 'string', 'uppercase?': 'boolean' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdDeleteimage: t.procedure
    .input(type({ id: 'string' }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplates: t.procedure
    .input(type({ id: 'string' }))
    .output(EmailTemplateListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdEmailTemplates: t.procedure
    .input(
      type({ id: 'string', 'templateContent?': 'string | null', 'templateName?': 'string | null' }),
    )
    .output(ContentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(type({ id: 'string' }))
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(
      type({
        id: 'string',
        'centerEmailContent?': 'boolean | null',
        'centerEmailContentPanel?': 'boolean | null',
        'centerEmailFooter?': 'boolean | null',
        'contentBackgroundColor?': 'string | null',
        'contentColor?': 'string | null',
        'contentLinkColor?': 'string | null',
        'emailBackgroundColor?': 'string | null',
        'emailColor?': 'string | null',
        'emailLinkColor?': 'string | null',
        'footerFontSize?': 'string | null',
        'footerLogoHeight?': 'string | null',
        'footerLogoPadding?': 'string | null',
        'footerPanelEmailContact?': 'boolean | null',
        'footerPanelPhoneContact?': 'boolean | null',
        'footerPanelWebsiteContact?': 'boolean | null',
        'headerLogoHeight?': 'string | null',
        'headerLogoPadding?': 'string | null',
        'panelBackgroundColor?': 'string | null',
        'panelColor?': 'string | null',
        'panelLinkColor?': 'string | null',
        'privacyPolicyLink?': 'string | null',
        'showContentPanel?': 'boolean | null',
        'showFooterLogo?': 'boolean | null',
        'showFooterPanel?': 'boolean | null',
        'showHeaderLogo?': 'boolean | null',
        'showHeaderPanel?': 'boolean | null',
      }),
    )
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(type({ id: 'string' }))
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplatesTemplateName: t.procedure
    .input(type({ id: 'string', templateName: 'string' }))
    .output(ContentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdEmailTemplatesTemplateName: t.procedure
    .input(type({ id: 'string', templateName: 'string' }))
    .output(ContentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdGoogleServiceAccount: t.procedure
    .input(
      type({
        id: 'string',
        'auth_provider_x509_cert_url?': 'string | null',
        'auth_uri?': 'string | null',
        'client_email?': 'string | null',
        'client_id?': 'string | null',
        'client_x509_cert_url?': 'string | null',
        'private_key?': 'string | null',
        'private_key_id?': 'string | null',
        'project_id?': 'string | null',
        'token_uri?': 'string | null',
        'type?': 'string | null',
      }),
    )
    .output(GoogleServiceAccountCredsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdGoogleServiceAccount: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdHolidaysHolidayIdClosed: t.procedure
    .input(type({ id: 'string', holidayId: 'string', closed: 'boolean' }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdRecover: t.procedure
    .input(type({ id: 'string' }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdServices: t.procedure
    .input(
      type({
        id: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BusinessServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdServices: t.procedure
    .input(type({ id: 'string', body: 'string[]' }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdServices: t.procedure
    .input(type({ id: 'string' }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdSettingsScopeSettingsScope: t.procedure
    .input(type({ id: 'string', settingsScope: 'string' }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdUploadimage: t.procedure
    .input(
      type({ id: 'string', 'imageFileData?': 'string | null', 'imageFileName?': 'string | null' }),
    )
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Resourcegroups: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'deleted?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ResourceGroupListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Resourcegroups: t.procedure
    .input(ResourceGroupInputModelSchema)
    .output(ResourceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcegroupsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcegroupsId: t.procedure
    .input(
      type({
        id: 'string',
        'description?': 'string | null',
        'email?': 'string | null',
        'name?': 'string | null',
      }),
    )
    .output(ResourceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcegroupsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcegroupsIdRecover: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Resources: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'resourceGroupId?': 'string',
        'email?': 'string',
        'name?': 'string',
        'deleted?': 'boolean',
        'googleAuthReturnUrl?': 'string',
        'outlookAuthReturnUrl?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Resources: t.procedure
    .input(
      type({
        'googleAuthReturnUrl?': 'string',
        'outlookAuthReturnUrl?': 'string',
        'address?': AddressInputModelSchema,
        'availability?': AvailabilityInputModelSchema,
        'contact?': ContactInputModelSchema,
        'customFields?': CustomFieldInputModelSchema,
        'description?': 'string | null',
        'email?': 'string | null',
        'groupId?': 'string | null',
        'locationId?': 'string | null',
        'name?': 'string | null',
        'options?': ResourceOptionsInputModelSchema,
        'recurringAvailability?': 'boolean | null',
        'serviceIds?': 'string[] | null',
        'timezoneId?': 'string | null',
      }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesAllocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceAllocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesAllocationsId: t.procedure
    .input(
      type({
        id: 'string',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'reason?': 'string | null',
        'repeat?': RepeatInputModelSchema,
        'repeats?': 'boolean | null',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesAllocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesBlockId: t.procedure
    .input(
      type({
        id: 'string',
        'allDay?': 'boolean | null',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'reason?': 'string | null',
        'repeat?': RepeatInputModelSchema,
        'repeats?': 'boolean | null',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesBlockId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesBlocksId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceBlockViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesBulk: t.procedure
    .input(
      type({
        'googleAuthReturnUrl?': 'string',
        'outlookAuthReturnUrl?': 'string',
        'resources?': type(type(ResourceBulkUpdateModelSchema).array()).or('null'),
      }),
    )
    .output(type(ResourceViewModelSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesBulk: t.procedure
    .input(
      type({
        'googleAuthReturnUrl?': 'string',
        'outlookAuthReturnUrl?': 'string',
        'resources?': type(type(ResourceInputModelSchema).array()).or('null'),
      }),
    )
    .output(type(ResourceViewModelSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesTimezones: t.procedure.output(SystemTimezoneViewModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSetupV1ResourcesId: t.procedure
    .input(
      type({ id: 'string', 'googleAuthReturnUrl?': 'string', 'outlookAuthReturnUrl?': 'string' }),
    )
    .output(ResourceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesId: t.procedure
    .input(
      type({
        id: 'string',
        'googleAuthReturnUrl?': 'string',
        'outlookAuthReturnUrl?': 'string',
        'address?': AddressUpdateModelSchema,
        'availability?': AvailabilityInputModelSchema,
        'contact?': ContactUpdateModelSchema,
        'customFields?': CustomFieldUpdateModelSchema,
        'description?': 'string | null',
        'email?': 'string | null',
        'groupId?': 'string | null',
        'locationId?': 'string | null',
        'name?': 'string | null',
        'options?': ResourceOptionsUpdateModelSchema,
        'recurringAvailability?': 'boolean | null',
        'serviceIds?': 'string[] | null',
        'timezoneId?': 'string | null',
      }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdAllocations: t.procedure
    .input(
      type({
        id: 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ResourceAllocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdAllocations: t.procedure
    .input(
      type({
        id: 'string',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'reason?': 'string | null',
        'repeat?': RepeatInputModelSchema,
        'repeats?': 'boolean | null',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdAvailability: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceAvailabilityViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdAvailability: t.procedure
    .input(
      type({
        id: 'string',
        'fri?': WeekDayInputModelSchema,
        'mon?': WeekDayInputModelSchema,
        'sat?': WeekDayInputModelSchema,
        'sun?': WeekDayInputModelSchema,
        'thu?': WeekDayInputModelSchema,
        'tue?': WeekDayInputModelSchema,
        'wed?': WeekDayInputModelSchema,
      }),
    )
    .output(ResourceAvailabilityViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdBlock: t.procedure
    .input(
      type({
        id: 'string',
        'allDay?': 'boolean | null',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'reason?': 'string | null',
        'repeat?': RepeatInputModelSchema,
        'repeats?': 'boolean | null',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdBlocks: t.procedure
    .input(
      type({
        id: 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ResourceBlockListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddress: t.procedure
    .input(type({ id: 'string', googleEmailAddress: 'string', 'googleAuthReturnUrl?': 'string' }))
    .output(CalendarAuthViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddress: t.procedure
    .input(type({ id: 'string', outlookEmailAddress: 'string', 'outlookAuthReturnUrl?': 'string' }))
    .output(CalendarAuthViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesIdDeleteimage: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdReassignAppointmentsResourceId: t.procedure
    .input(
      type({
        id: 'string',
        resourceId: 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'calendarId?': 'string',
      }),
    )
    .output(type(AppointmentViewModelSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdRecover: t.procedure
    .input(
      type({ id: 'string', 'googleAuthReturnUrl?': 'string', 'outlookAuthReturnUrl?': 'string' }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdServices: t.procedure
    .input(type({ id: 'string', body: 'string[]' }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdServices: t.procedure
    .input(type({ id: 'string', body: 'string[]' }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesIdServices: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdUploadimage: t.procedure
    .input(
      type({ id: 'string', 'imageFileData?': 'string | null', 'imageFileName?': 'string | null' }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Servicegroups: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ServiceGroupListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Servicegroups: t.procedure
    .input(ServiceGroupInputModelSchema)
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicegroupsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ServiceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicegroupsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'description?': 'string | null',
        'locationId?': 'string | null',
        'name?': 'string | null',
        'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicegroupsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicegroupsIdRecover: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Services: t.procedure
    .input(
      type({
        'locationId?': 'string',
        'serviceGroupId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deleted?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Services: t.procedure
    .input(ServiceInputModelSchema)
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesAllocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ServiceAllocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesAllocationsId: t.procedure
    .input(
      type({
        id: 'string',
        'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'locationId?': 'string | null',
        'reason?': 'string | null',
        'repeat?': RepeatInputModelSchema,
        'repeats?': 'boolean | null',
        'resourceId?': 'string | null',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ServiceAllocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesAllocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ServiceAllocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesBlockId: t.procedure
    .input(
      type({
        id: 'string',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'reason?': 'string | null',
        'repeat?': RepeatUpdateModelSchema,
        'repeats?': 'boolean | null',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ServiceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesBlockId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesBlocksId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceBlockViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesCalendar: t.procedure
    .input(ServiceCalendarInputModelSchema)
    .output(ServiceCalendarViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesCalendarId: t.procedure
    .input(type({ id: 'string' }))
    .output(ServiceCalendarViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ServiceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesId: t.procedure
    .input(
      type({
        id: 'string',
        'availability?': AvailabilityInputModelSchema,
        'bookingInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'customFields?': CustomFieldUpdateModelSchema,
        'description?': 'string | null',
        'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'fees?': ServiceFeesUpdateModelSchema,
        'locationId?': 'string | null',
        'maxCapacity?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'maxGroupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'mediaPageUrl?': 'string | null',
        'name?': 'string | null',
        'options?': ServiceOptionsUpdateModelSchema,
        'public?': 'boolean | null',
        'serviceGroupId?': 'string | null',
        'settings?': ServiceSettingsUpdateModelSchema,
        'type?': 'string | null',
      }),
    )
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdAllocations: t.procedure
    .input(
      type({
        id: 'string',
        'locationId?': 'string',
        'resourceId?': 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ServiceAllocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdAllocations: t.procedure
    .input(
      type({
        id: 'string',
        'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'locationId?': 'string | null',
        'reason?': 'string | null',
        'repeat?': RepeatInputModelSchema,
        'repeats?': 'boolean | null',
        'resourceId?': 'string | null',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ServiceAllocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdAllocationsBulk: t.procedure
    .input(
      type({
        id: 'string',
        'serviceAllocations?': type(type(ServiceAllocationInputModelSchema).array()).or('null'),
      }),
    )
    .output(type(ServiceAllocationViewModelSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdAvailability: t.procedure
    .input(type({ id: 'string' }))
    .output(ServiceAvailabilityViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesIdAvailability: t.procedure
    .input(
      type({
        id: 'string',
        'fri?': WeekDayInputModelSchema,
        'mon?': WeekDayInputModelSchema,
        'sat?': WeekDayInputModelSchema,
        'sun?': WeekDayInputModelSchema,
        'thu?': WeekDayInputModelSchema,
        'tue?': WeekDayInputModelSchema,
        'wed?': WeekDayInputModelSchema,
      }),
    )
    .output(ServiceAvailabilityViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdBlock: t.procedure
    .input(
      type({
        id: 'string',
        'endDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'locationId?': 'string | null',
        'reason?': 'string | null',
        'repeat?': RepeatInputModelSchema,
        'repeats?': 'boolean',
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .output(ServiceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdBlocks: t.procedure
    .input(
      type({
        id: 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ServiceBlockListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdCalendar: t.procedure
    .input(type({ id: 'string', 'locationId?': 'string' }))
    .output(ServiceCalendarViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesIdDeleteimage: t.procedure
    .input(type({ id: 'string' }))
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesIdRecover: t.procedure
    .input(type({ id: 'string' }))
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdResources: t.procedure
    .input(
      type({
        id: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'googleAuthReturnUrl?': 'string',
        'outlookAuthReturnUrl?': 'string',
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdUploadimage: t.procedure
    .input(
      type({ id: 'string', 'imageFileData?': 'string | null', 'imageFileName?': 'string | null' }),
    )
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
