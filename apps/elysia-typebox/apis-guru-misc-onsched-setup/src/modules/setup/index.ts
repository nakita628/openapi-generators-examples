import { Elysia, t } from 'elysia'
import {
  AddressInputModelSchema,
  AddressUpdateModelSchema,
  AddressViewModelSchema,
  AppointmentAuditViewModelSchema,
  AppointmentCustomerViewModelSchema,
  AppointmentListViewModelSchema,
  AppointmentReminderViewModelSchema,
  AppointmentRemindersInputModelSchema,
  AppointmentResourceViewModelSchema,
  AppointmentViewModelSchema,
  AuthorizedCompanyListViewModelSchema,
  AuthorizedCompanyViewModelSchema,
  AvailabilityInputModelSchema,
  AvailabilityViewModel2Schema,
  BusinessDefaultsInputModelSchema,
  BusinessDefaultsUpdateModelSchema,
  BusinessDefaultsViewModelSchema,
  BusinessHolidayViewModelSchema,
  BusinessHourInputModelSchema,
  BusinessHourViewModelSchema,
  BusinessHoursInputModelSchema,
  BusinessHoursUpdateModelSchema,
  BusinessHoursViewModelSchema,
  BusinessPermissionListViewModelSchema,
  BusinessPermissionViewModelSchema,
  BusinessServiceListViewModelSchema,
  BusinessServiceViewModelSchema,
  BusinessUserInputModelSchema,
  BusinessUserListViewModelSchema,
  BusinessUserPermissionViewModelSchema,
  BusinessUserUpdateModelSchema,
  BusinessUserViewModelSchema,
  CalendarAuthViewModelSchema,
  CalendarBlockInputModelSchema,
  CalendarBlockListViewModelSchema,
  CalendarBlockUpdateModelSchema,
  CalendarBlockViewModelSchema,
  CalendarHourViewModelSchema,
  CalendarHoursViewModelSchema,
  CompanyDomainInputModelSchema,
  CompanyDomainListViewModelSchema,
  CompanyDomainUpdateModelSchema,
  CompanyDomainViewModelSchema,
  CompanyInputModelSchema,
  CompanyUpdateModelSchema,
  CompanyViewModelSchema,
  ContactInputModelSchema,
  ContactUpdateModelSchema,
  ContactViewModelSchema,
  ContentResultSchema,
  CustomFieldInputModelSchema,
  CustomFieldUpdateModelSchema,
  CustomFieldViewModelSchema,
  CustomerListViewModelSchema,
  CustomerPrivacyViewModelSchema,
  CustomerViewModelSchema,
  EmailTemplateInputModelSchema,
  EmailTemplateListViewModelSchema,
  EmailTemplateViewModelSchema,
  GoogleServiceAccountCredsSchema,
  LocationInputModelSchema,
  LocationListViewModelSchema,
  LocationUpdateModelSchema,
  LocationViewModelSchema,
  LocationsInputModelSchema,
  MasterEmailTemplateSettingsViewModelSchema,
  MasterTemplateSettingsInputModelSchema,
  OnlineSettingsInputModelSchema,
  OnlineSettingsUpdateModelSchema,
  OnlineSettingsViewModelSchema,
  PhoneViewModelSchema,
  RegionInputModelSchema,
  RegionListViewModelSchema,
  RegionUpdateModelSchema,
  RegionViewModelSchema,
  RepeatInputModelSchema,
  RepeatUpdateModelSchema,
  RepeatViewModelSchema,
  ResourceAllocationInputModelSchema,
  ResourceAllocationListViewModelSchema,
  ResourceAllocationUpdateModelSchema,
  ResourceAllocationViewModelSchema,
  ResourceAvailabilityViewModelSchema,
  ResourceBlockInputModelSchema,
  ResourceBlockListViewModelSchema,
  ResourceBlockUpdateModelSchema,
  ResourceBlockViewModelSchema,
  ResourceBulkUpdateModelSchema,
  ResourceGroupInputModelSchema,
  ResourceGroupListViewModelSchema,
  ResourceGroupUpdateModelSchema,
  ResourceGroupViewModelSchema,
  ResourceHourViewModelSchema,
  ResourceHoursViewModelSchema,
  ResourceImageInputModelSchema,
  ResourceInputModelSchema,
  ResourceListViewModelSchema,
  ResourceOptionsInputModelSchema,
  ResourceOptionsUpdateModelSchema,
  ResourceServiceViewModelSchema,
  ResourceUpdateModelSchema,
  ResourceViewModelSchema,
  ResourcesInputModelSchema,
  ResourcesUpdateModelSchema,
  ScheduleInputModelSchema,
  ScheduleListViewModelSchema,
  ScheduleUpdateModelSchema,
  ScheduleViewModelSchema,
  ServiceAllocationInputModelSchema,
  ServiceAllocationListViewModelSchema,
  ServiceAllocationUpdateModelSchema,
  ServiceAllocationViewModelSchema,
  ServiceAllocationsInputModelSchema,
  ServiceAvailabilityViewModelSchema,
  ServiceBlockInputModelSchema,
  ServiceBlockListViewModelSchema,
  ServiceBlockUpdateModelSchema,
  ServiceBlockViewModelSchema,
  ServiceCalendarInputModelSchema,
  ServiceCalendarViewModelSchema,
  ServiceFeesInputModelSchema,
  ServiceFeesUpdateModelSchema,
  ServiceGroupInputModelSchema,
  ServiceGroupListViewModelSchema,
  ServiceGroupViewModelSchema,
  ServiceHourViewModelSchema,
  ServiceHoursViewModelSchema,
  ServiceImageInputModelSchema,
  ServiceInputModelSchema,
  ServiceListViewModelSchema,
  ServiceOptionsInputModelSchema,
  ServiceOptionsUpdateModelSchema,
  ServiceSettingsInputModelSchema,
  ServiceSettingsUpdateModelSchema,
  ServiceUpdateModelSchema,
  ServiceViewModelSchema,
  SystemTimezoneViewModelSchema,
  TimezoneViewModelSchema,
  TimezonesViewModelSchema,
  TravelViewModelSchema,
  WeekDayInputModelSchema,
  WeekDayViewModel2Schema,
} from '../../components/schemas'
import { SetupModel } from './model'

export const setup = new Elysia()
  .model({
    AddressInputModel: AddressInputModelSchema,
    AddressUpdateModel: AddressUpdateModelSchema,
    AddressViewModel: AddressViewModelSchema,
    AppointmentAuditViewModel: AppointmentAuditViewModelSchema,
    AppointmentCustomerViewModel: AppointmentCustomerViewModelSchema,
    AppointmentListViewModel: AppointmentListViewModelSchema,
    AppointmentReminderViewModel: AppointmentReminderViewModelSchema,
    AppointmentRemindersInputModel: AppointmentRemindersInputModelSchema,
    AppointmentResourceViewModel: AppointmentResourceViewModelSchema,
    AppointmentViewModel: AppointmentViewModelSchema,
    AuthorizedCompanyListViewModel: AuthorizedCompanyListViewModelSchema,
    AuthorizedCompanyViewModel: AuthorizedCompanyViewModelSchema,
    AvailabilityInputModel: AvailabilityInputModelSchema,
    AvailabilityViewModel2: AvailabilityViewModel2Schema,
    BusinessDefaultsInputModel: BusinessDefaultsInputModelSchema,
    BusinessDefaultsUpdateModel: BusinessDefaultsUpdateModelSchema,
    BusinessDefaultsViewModel: BusinessDefaultsViewModelSchema,
    BusinessHolidayViewModel: BusinessHolidayViewModelSchema,
    BusinessHourInputModel: BusinessHourInputModelSchema,
    BusinessHourViewModel: BusinessHourViewModelSchema,
    BusinessHoursInputModel: BusinessHoursInputModelSchema,
    BusinessHoursUpdateModel: BusinessHoursUpdateModelSchema,
    BusinessHoursViewModel: BusinessHoursViewModelSchema,
    BusinessPermissionListViewModel: BusinessPermissionListViewModelSchema,
    BusinessPermissionViewModel: BusinessPermissionViewModelSchema,
    BusinessServiceListViewModel: BusinessServiceListViewModelSchema,
    BusinessServiceViewModel: BusinessServiceViewModelSchema,
    BusinessUserInputModel: BusinessUserInputModelSchema,
    BusinessUserListViewModel: BusinessUserListViewModelSchema,
    BusinessUserPermissionViewModel: BusinessUserPermissionViewModelSchema,
    BusinessUserUpdateModel: BusinessUserUpdateModelSchema,
    BusinessUserViewModel: BusinessUserViewModelSchema,
    CalendarAuthViewModel: CalendarAuthViewModelSchema,
    CalendarBlockInputModel: CalendarBlockInputModelSchema,
    CalendarBlockListViewModel: CalendarBlockListViewModelSchema,
    CalendarBlockUpdateModel: CalendarBlockUpdateModelSchema,
    CalendarBlockViewModel: CalendarBlockViewModelSchema,
    CalendarHourViewModel: CalendarHourViewModelSchema,
    CalendarHoursViewModel: CalendarHoursViewModelSchema,
    CompanyDomainInputModel: CompanyDomainInputModelSchema,
    CompanyDomainListViewModel: CompanyDomainListViewModelSchema,
    CompanyDomainUpdateModel: CompanyDomainUpdateModelSchema,
    CompanyDomainViewModel: CompanyDomainViewModelSchema,
    CompanyInputModel: CompanyInputModelSchema,
    CompanyUpdateModel: CompanyUpdateModelSchema,
    CompanyViewModel: CompanyViewModelSchema,
    ContactInputModel: ContactInputModelSchema,
    ContactUpdateModel: ContactUpdateModelSchema,
    ContactViewModel: ContactViewModelSchema,
    ContentResult: ContentResultSchema,
    CustomFieldInputModel: CustomFieldInputModelSchema,
    CustomFieldUpdateModel: CustomFieldUpdateModelSchema,
    CustomFieldViewModel: CustomFieldViewModelSchema,
    CustomerListViewModel: CustomerListViewModelSchema,
    CustomerPrivacyViewModel: CustomerPrivacyViewModelSchema,
    CustomerViewModel: CustomerViewModelSchema,
    EmailTemplateInputModel: EmailTemplateInputModelSchema,
    EmailTemplateListViewModel: EmailTemplateListViewModelSchema,
    EmailTemplateViewModel: EmailTemplateViewModelSchema,
    GoogleServiceAccountCreds: GoogleServiceAccountCredsSchema,
    LocationInputModel: LocationInputModelSchema,
    LocationListViewModel: LocationListViewModelSchema,
    LocationUpdateModel: LocationUpdateModelSchema,
    LocationViewModel: LocationViewModelSchema,
    LocationsInputModel: LocationsInputModelSchema,
    MasterEmailTemplateSettingsViewModel: MasterEmailTemplateSettingsViewModelSchema,
    MasterTemplateSettingsInputModel: MasterTemplateSettingsInputModelSchema,
    OnlineSettingsInputModel: OnlineSettingsInputModelSchema,
    OnlineSettingsUpdateModel: OnlineSettingsUpdateModelSchema,
    OnlineSettingsViewModel: OnlineSettingsViewModelSchema,
    PhoneViewModel: PhoneViewModelSchema,
    RegionInputModel: RegionInputModelSchema,
    RegionListViewModel: RegionListViewModelSchema,
    RegionUpdateModel: RegionUpdateModelSchema,
    RegionViewModel: RegionViewModelSchema,
    RepeatInputModel: RepeatInputModelSchema,
    RepeatUpdateModel: RepeatUpdateModelSchema,
    RepeatViewModel: RepeatViewModelSchema,
    ResourceAllocationInputModel: ResourceAllocationInputModelSchema,
    ResourceAllocationListViewModel: ResourceAllocationListViewModelSchema,
    ResourceAllocationUpdateModel: ResourceAllocationUpdateModelSchema,
    ResourceAllocationViewModel: ResourceAllocationViewModelSchema,
    ResourceAvailabilityViewModel: ResourceAvailabilityViewModelSchema,
    ResourceBlockInputModel: ResourceBlockInputModelSchema,
    ResourceBlockListViewModel: ResourceBlockListViewModelSchema,
    ResourceBlockUpdateModel: ResourceBlockUpdateModelSchema,
    ResourceBlockViewModel: ResourceBlockViewModelSchema,
    ResourceBulkUpdateModel: ResourceBulkUpdateModelSchema,
    ResourceGroupInputModel: ResourceGroupInputModelSchema,
    ResourceGroupListViewModel: ResourceGroupListViewModelSchema,
    ResourceGroupUpdateModel: ResourceGroupUpdateModelSchema,
    ResourceGroupViewModel: ResourceGroupViewModelSchema,
    ResourceHourViewModel: ResourceHourViewModelSchema,
    ResourceHoursViewModel: ResourceHoursViewModelSchema,
    ResourceImageInputModel: ResourceImageInputModelSchema,
    ResourceInputModel: ResourceInputModelSchema,
    ResourceListViewModel: ResourceListViewModelSchema,
    ResourceOptionsInputModel: ResourceOptionsInputModelSchema,
    ResourceOptionsUpdateModel: ResourceOptionsUpdateModelSchema,
    ResourceServiceViewModel: ResourceServiceViewModelSchema,
    ResourceUpdateModel: ResourceUpdateModelSchema,
    ResourceViewModel: ResourceViewModelSchema,
    ResourcesInputModel: ResourcesInputModelSchema,
    ResourcesUpdateModel: ResourcesUpdateModelSchema,
    ScheduleInputModel: ScheduleInputModelSchema,
    ScheduleListViewModel: ScheduleListViewModelSchema,
    ScheduleUpdateModel: ScheduleUpdateModelSchema,
    ScheduleViewModel: ScheduleViewModelSchema,
    ServiceAllocationInputModel: ServiceAllocationInputModelSchema,
    ServiceAllocationListViewModel: ServiceAllocationListViewModelSchema,
    ServiceAllocationUpdateModel: ServiceAllocationUpdateModelSchema,
    ServiceAllocationViewModel: ServiceAllocationViewModelSchema,
    ServiceAllocationsInputModel: ServiceAllocationsInputModelSchema,
    ServiceAvailabilityViewModel: ServiceAvailabilityViewModelSchema,
    ServiceBlockInputModel: ServiceBlockInputModelSchema,
    ServiceBlockListViewModel: ServiceBlockListViewModelSchema,
    ServiceBlockUpdateModel: ServiceBlockUpdateModelSchema,
    ServiceBlockViewModel: ServiceBlockViewModelSchema,
    ServiceCalendarInputModel: ServiceCalendarInputModelSchema,
    ServiceCalendarViewModel: ServiceCalendarViewModelSchema,
    ServiceFeesInputModel: ServiceFeesInputModelSchema,
    ServiceFeesUpdateModel: ServiceFeesUpdateModelSchema,
    ServiceGroupInputModel: ServiceGroupInputModelSchema,
    ServiceGroupListViewModel: ServiceGroupListViewModelSchema,
    ServiceGroupViewModel: ServiceGroupViewModelSchema,
    ServiceHourViewModel: ServiceHourViewModelSchema,
    ServiceHoursViewModel: ServiceHoursViewModelSchema,
    ServiceImageInputModel: ServiceImageInputModelSchema,
    ServiceInputModel: ServiceInputModelSchema,
    ServiceListViewModel: ServiceListViewModelSchema,
    ServiceOptionsInputModel: ServiceOptionsInputModelSchema,
    ServiceOptionsUpdateModel: ServiceOptionsUpdateModelSchema,
    ServiceSettingsInputModel: ServiceSettingsInputModelSchema,
    ServiceSettingsUpdateModel: ServiceSettingsUpdateModelSchema,
    ServiceUpdateModel: ServiceUpdateModelSchema,
    ServiceViewModel: ServiceViewModelSchema,
    SystemTimezoneViewModel: SystemTimezoneViewModelSchema,
    TimezoneViewModel: TimezoneViewModelSchema,
    TimezonesViewModel: TimezonesViewModelSchema,
    TravelViewModel: TravelViewModelSchema,
    WeekDayInputModel: WeekDayInputModelSchema,
    WeekDayViewModel2: WeekDayViewModel2Schema,
  })
  .get('/setup/v1/appointments', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1AppointmentsQuery,
    response: { 200: 'AppointmentListViewModel' },
    detail: {
      tags: ['Appointments'],
      summary: 'List Appointments',
      description:
        '<p>Use this endpoint to return a <b>List of Appointments</b>. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further. For more information: <a href="https://onsched.readme.io/docs/appointments-overview">Appointments Overview</a></p>',
      operationId: 'getSetupV1Appointments',
    },
  })
  .get('/setup/v1/appointments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1AppointmentsByIdParams,
    response: { 200: 'AppointmentViewModel' },
    detail: {
      tags: ['Appointments'],
      summary: 'Get Appointment',
      description:
        "<p>Use this endpoint to return an <b>Appointment</b> object. A valid <b>appointment id</b> is required. Find appointment id's by using the <i>GET​/setup​/v1​/appointments</i> endpoint.</p>",
      operationId: 'getSetupV1AppointmentsById',
    },
  })
  .put('/setup/v1/appointments/:id/reassign/resource/:resourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1AppointmentsByIdReassignResourceByResourceIdParams,
    response: { 200: 'AppointmentViewModel' },
    detail: {
      tags: ['Appointments'],
      summary: 'Reassign Appointment',
      description:
        "<p>Use this endpoint to <b>Reassign</b> an appointment from one resource to another. The result returned is a single appointment that was reassigned to the target resource. A valid <b>appointment id</b> and <b>resource id</b> is required. Find appointment id's by using the <i>GET /setup/v1/appointments</i> endpoint, find resource id's by using the <i>GET ​/setup​/v1​/resources</i> endpoint.</p>",
      operationId: 'putSetupV1AppointmentsByIdReassignResourceByResourceId',
    },
  })
  .get('/setup/v1/businessusers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1BusinessusersQuery,
    response: { 200: 'BusinessUserListViewModel' },
    detail: {
      tags: ['BusinessUsers'],
      summary: 'List Users',
      description:
        '<p>Use this endpoint to return a <b>List of Business Users and their Roles</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1Businessusers',
    },
  })
  .post('/setup/v1/businessusers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessUserInputModel',
    response: { 200: 'BusinessUserViewModel' },
    detail: {
      tags: ['BusinessUsers'],
      summary: 'Create User',
      description:
        '<p>Use this endpoint to <b>Create</b> a Business User. If not specified, the business location defaults to the primary business location. </p>\r\n<p>Required fields: <b>Name</b>, <b>Email</b> and <b>Role</b><b>Note:</b> If the businessUser is a bookable resource (bizresource) then a resourceId is required.</p>\r\n<p>For role, use one of the values listed. <b>Business Roles Include: bizowner</b> (Business Owner), <b>bizadmin</b> (Business Administrator), <b>bizresource</b> (Business User - Bookable Resource).</p>\r\n<p>The <b>sendRegistrationInvite</b> parameter is available to API consumers for their own use. It provides no added functionality in OnSched.</p>',
      operationId: 'postSetupV1Businessusers',
    },
  })
  .get('/setup/v1/businessusers/permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1BusinessusersPermissionsQuery,
    response: { 200: 'BusinessPermissionListViewModel' },
    detail: {
      tags: ['BusinessUsers'],
      summary: 'List User Permissions',
      description:
        '<p>Use this endpoint to return a <b>List of Business User Permissions by Role</b>. Results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1BusinessusersPermissions',
    },
  })
  .get('/setup/v1/businessusers/:email/companies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1BusinessusersByEmailCompaniesParams,
    query: SetupModel.getSetupV1BusinessusersByEmailCompaniesQuery,
    response: { 200: 'AuthorizedCompanyListViewModel' },
    detail: {
      tags: ['BusinessUsers'],
      summary: 'List User Companies',
      description:
        '<p>Use this endpoint to return a <b>List of Companies</b> associated with the business users email requested. A business user <b>email</b> address is required. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1BusinessusersByEmailCompanies',
    },
  })
  .get('/setup/v1/businessusers/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1BusinessusersByEmailParams,
    response: { 200: 'BusinessUserViewModel' },
    detail: {
      tags: ['BusinessUsers'],
      summary: 'Get User',
      description:
        "<p>Use this endpoint to return a <b>Business User</b> object. A valid <b>businessUser id</b> is required. Find businessUser id's using the <i>GET /setup/v1/businessusers</i> endpoint.</p>",
      operationId: 'getSetupV1BusinessusersByEmail',
    },
  })
  .put('/setup/v1/businessusers/:email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1BusinessusersByEmailParams,
    body: 'BusinessUserUpdateModel',
    response: { 200: 'BusinessUserViewModel' },
    detail: {
      tags: ['BusinessUsers'],
      summary: 'Update User',
      description:
        '<p>Use this endpoint to <b>Update</b> a Business User. A valid <b>businessUser id</b> is required.</p>\r\n<p>\r\n  <b>Business Roles Include: bizowner</b> (Business Owner), <b>bizadmin</b> (Business Administrator), <b>bizresource</b> (Business User - Bookable Resource).</p>',
      operationId: 'putSetupV1BusinessusersByEmail',
    },
  })
  .delete('/setup/v1/businessusers/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1BusinessusersByEmailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['BusinessUsers'],
      summary: 'Delete User',
      description:
        '<p>Use this endpoint to permanently <b>Delete</b> a Business User. A valid <b>businessUser id</b> is required.</p>',
      operationId: 'deleteSetupV1BusinessusersByEmail',
    },
  })
  .get('/setup/v1/calendars', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1CalendarsQuery,
    response: { 200: 'ScheduleListViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'List Calendars',
      description:
        '<p>Use this endpoint to return a <b>List of Calendars</b> from the requested location. If not specified, the business location defaults to the primary business location. </p>',
      operationId: 'getSetupV1Calendars',
    },
  })
  .post('/setup/v1/calendars', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScheduleInputModel',
    response: { 200: 'ScheduleViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'DEPRECATING: Create',
      description:
        '<p>\r\n  <b>DEPRECATING:</b> Create Calendar</p>\r\n<p>We are no longer supporting Multiple Calendar Functionality as it is part of our Legacy Application and has no relevance in the API.</p>',
      operationId: 'postSetupV1Calendars',
    },
  })
  .put('/setup/v1/calendars/block/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1CalendarsBlockByIdParams,
    body: 'CalendarBlockUpdateModel',
    response: { 200: 'CalendarBlockViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'Update Calendar Block',
      description:
        '<p>Use this endpoint to <b>Create</b> a Calendar Block. A valid <b>calendarBlock id</b> is required. Refer to the <i>POST ​/setup​/v1​/calendars​/{id}​/block</i> endpoint for fieldnames and details.</p>',
      operationId: 'putSetupV1CalendarsBlockById',
    },
  })
  .delete('/setup/v1/calendars/block/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1CalendarsBlockByIdParams,
    response: { 200: 'CalendarBlockViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'Delete Calendar Block',
      description:
        '<p>Use this endpoint to permanently <b>Delete</b> a calendar block. A valid <b>calendarBlock id</b> is required.</p>',
      operationId: 'deleteSetupV1CalendarsBlockById',
    },
  })
  .get('/setup/v1/calendars/blocks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CalendarsBlocksByIdParams,
    response: { 200: 'CalendarBlockViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'Get Calendar Block',
      description:
        '<p>Use this endpoint to return a <b>Calendar Block</b>. A valid <b>calendarBlock id</b> is required. </p>',
      operationId: 'getSetupV1CalendarsBlocksById',
    },
  })
  .get('/setup/v1/calendars/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CalendarsByIdParams,
    response: { 200: 'ScheduleViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'Get Calendar',
      description:
        '<p>Use this endpoint to return a <b>Calendar</b> object. A valid <b>calendar id</b> is required.</p>',
      operationId: 'getSetupV1CalendarsById',
    },
  })
  .put('/setup/v1/calendars/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1CalendarsByIdParams,
    body: 'ScheduleUpdateModel',
    response: { 200: 'ScheduleViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'Update Calendar',
      description:
        '<p>Use this endpoint to <b>Update</b> a calendar object. A valid <b>calendar id</b> is required. When your company was created a calendar object was automatically created with 24-hour weekly availability. Its <b>name = Main</b>, the <b>type = resource</b> and by default the <b>interval = 30 mins</b>. We are currently supporting resource calendar type. Other types were part of our Legacy Application and has no relevance in the API product.</p>',
      operationId: 'putSetupV1CalendarsById',
    },
  })
  .delete('/setup/v1/calendars/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1CalendarsByIdParams,
    response: { 200: 'ScheduleViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'Delete Calendar',
      description:
        '<p>Use this endpoint to <b>Delete</b> a calendar object. A valid <b>calendar id</b> is required. The calendar is not permanently deleted and can be recovered by using the <i>PUT ​/setup​/v1​/calendars​/{id}​/recover </i>endpoint.</p>',
      operationId: 'deleteSetupV1CalendarsById',
    },
  })
  .post('/setup/v1/calendars/:id/block', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1CalendarsByIdBlockParams,
    body: 'CalendarBlockInputModel',
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'Create Calendar Block',
      description:
        '<p>Use this endpoint to <b>Create</b> a Calendar Block. A valid <b>calendar id</b> is required.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>.</p>\r\n<p>Calendar blocks can be set to specific time ranges or for the whole day. Th block a whole day set the startTime to 0 and endTime to 2400.</p>\r\n<p>Calendar blocks can be for a specific date range instance or set to repeat at a specified frequency.</p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M</b> for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the block repeats. For example, an interval of 2 for a weekly block means that the block will repeat every 2nd week beginning at the day specified. A daily block with an interval of 10 means the block will repeat every 10 days. The interval property applies to all repeat frequencies. <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY BLOCKS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY BLOCKS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b>  is required and should be set to <b>“W”</b>.  You must specify the <b>weekdays</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>. For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the block date range.</p>\r\n<p>\r\n  <b>MONTHLY BLOCKS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly, <b>monthDay</b> is the day of the month you want blocked.  If monthDay=’15’ this means to block the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on. For <b>monthType M</b>, monthDay value contains 2 digits: day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”.</p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
      operationId: 'postSetupV1CalendarsByIdBlock',
    },
  })
  .get('/setup/v1/calendars/:id/blocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CalendarsByIdBlocksParams,
    query: SetupModel.getSetupV1CalendarsByIdBlocksQuery,
    response: { 200: 'CalendarBlockListViewModel', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'List Calendar Blocks',
      description:
        '<p>Use this endpoint to return a <b>List of Calendar Blocks</b> for the requested calendar. A valid <b>calendar id</b> is required. </p>',
      operationId: 'getSetupV1CalendarsByIdBlocks',
    },
  })
  .put('/setup/v1/calendars/:id/recover', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1CalendarsByIdRecoverParams,
    response: { 200: 'ScheduleViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'Recover Calendar',
      description:
        '<p>Use this endpoint to <b>Recover</b> a previously deleted calendar object. A valid <b>calendar id</b> is required.</p>',
      operationId: 'putSetupV1CalendarsByIdRecover',
    },
  })
  .get('/setup/v1/calendars/:id/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CalendarsByIdServicesParams,
    query: SetupModel.getSetupV1CalendarsByIdServicesQuery,
    response: { 200: 'ServiceListViewModel' },
    detail: {
      tags: ['Calendars'],
      summary: 'List Calendar Services',
      description:
        "<p>Use this endpoint to return a <b>List of Linked Services</b> of a calendar object. A valid <b>calendar id</b> is required. Find calendar id's by using the <i>GET /setup/v1/calendars</i> endpoint.</p>",
      operationId: 'getSetupV1CalendarsByIdServices',
    },
  })
  .get('/setup/v1/companies', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CompanyViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Get Company',
      description:
        '<p>Use this endpoint to return the <b>Authorized Company</b> information. The company is the main entity that oversees all business locations defined below it, hierarchically. </p>\r\n<p>Access to the company credentials gives you access to all business locations defined in the authorized company. Client credentials resolve to a single company and are purposely hidden from this endpoint.</p>',
      operationId: 'getSetupV1Companies',
    },
  })
  .put('/setup/v1/companies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompanyUpdateModel',
    response: { 200: 'CompanyViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Update Company',
      description:
        '<p>Use this endpoint to <b>Update</b> the authorized company information. Your client credentials resolve to a single company. The timezoneName must be expressed as an IANA Timezone, e.g., <i>America/New_York</i>. </p>\r\n<p>For more information: <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">Timezone IANA Wiki</a></p>',
      operationId: 'putSetupV1Companies',
    },
  })
  .post('/setup/v1/companies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompanyInputModel',
    response: { 200: 'CompanyViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Create Company',
      description:
        '<p>Use this endpoint to <b>Create</b> a new authorized company.</p>\r\n<p>\r\n  <b>Note: Special API Partner credentials are required to access this endpoint.</b>\r\n</p>\r\n<p>The <b>name, registrationEmail, phone, country</b> and <b>timezoneName</b> are required fields. For <b>country</b> use the standard ISO 3166 2-character country code.</p>\r\n<p>The <b>timezoneName</b> must be expressed as an IANA Timezone e.g., <i>America/New_York</i>.</p>\r\n<p>For more information: <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">Timezone IANA Wiki</a></p>',
      operationId: 'postSetupV1Companies',
    },
  })
  .get('/setup/v1/companies/domains', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CompanyDomainListViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'List Company Domains',
      description:
        '<p>Use this endpoint to return a <b>List of Company Domains</b> for the authorized company. To share the OnSchedJS booking widget on your website or in your application your domain must be listed.</p>',
      operationId: 'getSetupV1CompaniesDomains',
    },
  })
  .post('/setup/v1/companies/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompanyDomainInputModel',
    response: { 200: 'CompanyDomainViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Create Company Domain',
      description:
        '<p>Use this endpoint to <b>Create</b> an OnSchedJs domain for your authorized company. To share the OnSchedJS booking widget on your website or in your application you must add the domain.</p>',
      operationId: 'postSetupV1CompaniesDomains',
    },
  })
  .get('/setup/v1/companies/domains/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CompaniesDomainsByIdParams,
    response: { 200: 'CompanyDomainViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Get Company Domain',
      description:
        '<p>Use this endpoint to return a <b>Company Domain</b> object. A valid <b>companyDomain id</b> is required. </p>',
      operationId: 'getSetupV1CompaniesDomainsById',
    },
  })
  .put('/setup/v1/companies/domains/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1CompaniesDomainsByIdParams,
    body: 'CompanyDomainUpdateModel',
    response: { 200: 'CompanyDomainViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Update Company Domain',
      description:
        '<p>Use this endpoint to <b>Update</b> an OnSchedJs domain for your authorized company. A valid <b>companyDomain id</b> is required.</p>',
      operationId: 'putSetupV1CompaniesDomainsById',
    },
  })
  .delete('/setup/v1/companies/domains/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1CompaniesDomainsByIdParams,
    response: { 200: 'CompanyDomainViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Delete Company Domain',
      description:
        '<p>Use this endpoint to <b>Delete</b> an OnSchedJs domain from your authorized company. A valid <b>companyDomain id</b> is required.</p>',
      operationId: 'deleteSetupV1CompaniesDomainsById',
    },
  })
  .get('/setup/v1/companies/email/templates', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EmailTemplateListViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'List Email Templates',
      description:
        '<p>Use this endpoint to return a <b>List of Email Templates</b> that are provided and may be customized. If the template has been customized, the customized property is true. The scope parameter indicates if the email template has been customized at the Business Location level or Company level. This endpoint returns <b>only company level templates</b>, so the scope is always company.</p>',
      operationId: 'getSetupV1CompaniesEmailTemplates',
    },
  })
  .get('/setup/v1/companies/email/templates/master', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MasterEmailTemplateSettingsViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Get Master Template Settings',
      description:
        '<p>Use this endpoint to return the <b>Master Email Template Settings</b>. Settings exist for showing or hiding email panels and for changing color schemes. </p>',
      operationId: 'getSetupV1CompaniesEmailTemplatesMaster',
    },
  })
  .post('/setup/v1/companies/email/templates/master', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MasterTemplateSettingsInputModel',
    response: { 200: 'MasterEmailTemplateSettingsViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Create Master Template Settings',
      description:
        '<p>Use this endpoint to <b>Create Custom Master Email Template Settings</b>. Settings exist for showing or hiding email panels and for changing color schemes. Use the <i>GET ​/setup​/v1​/companies​/email​/templates</i> endpoint to display the settings offered. Changes to the Master Template Settings will be reflected in all business locations associated with this company. </p>\r\n<p>The email template endpoints work a little differently than most. There are no endpoints to update the templates, we use the post endpoint to create a custom template instead. This endpoint creates a new custom Master Template Settings file that will be used instead. If you delete it you are deleting the custom template settings you created and the original default Master Template created by OnSched would be reactivated.</p>',
      operationId: 'postSetupV1CompaniesEmailTemplatesMaster',
    },
  })
  .delete('/setup/v1/companies/email/templates/master', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MasterEmailTemplateSettingsViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Delete Master Template Settings',
      description:
        '<p>Use this endpoint to <b>Delete Custom Master Email Template Settings</b>. Deleting a custom master email template setting will reactivate the original default OnSched template settings.</p>',
      operationId: 'deleteSetupV1CompaniesEmailTemplatesMaster',
    },
  })
  .get('/setup/v1/companies/email/templates/:templateName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CompaniesEmailTemplatesByTemplateNameParams,
    response: { 200: 'ContentResult' },
    detail: {
      tags: ['Companies'],
      summary: 'Get Email Template',
      description:
        "<p>Use this endpoint to return the requested <b>Email Template</b>. If it wasn't customized the default template is returned. The response content is in html format. A valid emailTemplate <b>name</b> is required. Find template names by using the: <i>GET ​/setup​/v1​/companies​/email​/templates</i> endpoint. Note: The master template cannot be accessed here. </p>\r\n<p>To create custom company email templates, go to the <i>POST ​/setup​/v1​/locations​/{id}​/email​/templates</i> endpoint and create a template using the Primary Business Location Id.</p>",
      operationId: 'getSetupV1CompaniesEmailTemplatesByTemplateName',
    },
  })
  .get('/setup/v1/companies/regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1CompaniesRegionsQuery,
    response: { 200: 'RegionListViewModel', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Companies'],
      summary: 'List Regions',
      description:
        '<p>Use this endpoint to return a list of <b>Regions</b> in the authorized company. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further. </p>',
      operationId: 'getSetupV1CompaniesRegions',
    },
  })
  .post('/setup/v1/companies/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegionInputModel',
    response: { 200: 'RegionViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Create Region',
      description:
        '<p>Use this endpoint to <b>Create</b> a region object. Regions can be mapped to business locations. They can be used by the locations endpoints to filter locations by region id.</p>',
      operationId: 'postSetupV1CompaniesRegions',
    },
  })
  .get('/setup/v1/companies/regions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CompaniesRegionsByIdParams,
    response: { 200: 'RegionViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Get Region',
      description:
        '<p>Use this endpoint to return a <b>Region</b> object. A valid <b>region id</b> is required.</p>',
      operationId: 'getSetupV1CompaniesRegionsById',
    },
  })
  .put('/setup/v1/companies/regions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1CompaniesRegionsByIdParams,
    body: 'RegionUpdateModel',
    response: { 200: 'RegionViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Update Region',
      description:
        '<p>Use this endpoint to <b>Update</b> a region object. A valid <b>region id</b> is required.</p>',
      operationId: 'putSetupV1CompaniesRegionsById',
    },
  })
  .delete('/setup/v1/companies/regions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1CompaniesRegionsByIdParams,
    response: { 200: 'RegionViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'Delete Region',
      description:
        "<p>Use this endpoint to <b>Delete</b> a region object. A valid <b>region id</b> is required. If the region is related to any business locations it won't be deleted. You must first remove any references to region id from the business locations prior to deleting.</p>",
      operationId: 'deleteSetupV1CompaniesRegionsById',
    },
  })
  .get('/setup/v1/companies/timezones/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CompaniesTimezonesByDateParams,
    response: { 200: 'TimezoneViewModel' },
    detail: {
      tags: ['Companies'],
      summary: 'List Time Zones',
      description:
        '<p>Use this endpoint to return a <b>List of timezone names, timezoneIana and tzOffset values</b> calculated for the date requested. Daylight Savings may or may not apply depending on the date specified.</p>',
      operationId: 'getSetupV1CompaniesTimezonesByDate',
    },
  })
  .get('/setup/v1/customers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1CustomersQuery,
    response: { 200: 'CustomerListViewModel' },
    detail: {
      tags: ['Customers'],
      summary: 'List Customers',
      description:
        '<p>Use this endpoint to return a <b>List of Customers</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1Customers',
    },
  })
  .get('/setup/v1/customers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CustomersByIdParams,
    response: { 200: 'CustomerViewModel' },
    detail: {
      tags: ['Customers'],
      summary: 'Get Customer',
      description:
        "<p>Use this endpoint to return a <b>Customer</b> object. A valid <b>customer id</b> is required. Find customer id's by using the <i>GET /setup/v1/customers</i> endpoint.</p>",
      operationId: 'getSetupV1CustomersById',
    },
  })
  .get('/setup/v1/customers/:id/privacy', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1CustomersByIdPrivacyParams,
    response: { 200: 'CustomerPrivacyViewModel' },
    detail: {
      tags: ['Customers'],
      summary: 'Get Customer Data',
      description:
        "<p>Use this endpoint to return the <b>Customer</b> object. A valid <b>customer id</b> is required. Find customer id's using the <i>GET /setup/v1/customers</i> endpoint.</p>",
      operationId: 'getSetupV1CustomersByIdPrivacy',
    },
  })
  .get('/setup/v1/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1LocationsQuery,
    response: { 200: 'LocationListViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'List Locations',
      description:
        '<p>Use this endpoint to <b>List Business Locations</b> associated with your company. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>\r\n<p>\r\n  <b>IMPORTANT DEPRECATION NOTICE</b>: The following online settings parameters were intended for internal use in our Portal application only. They will be deprecated on <b>OCTOBER 15, 2022</b>. These fields are currently part of the <b>SETTINGS</b> object in all location endpoints: <b>businessId, enabled, familyMembersEnabled, serviceLabel, resourceLabel, resourceAnyLabel, resourceSelection, liveMode, formFlow, availabilityForm, showServiceGroups, showOnSchedLogo, showBusinessLogo, disableAuthorization, hideNavBar, hideLocationNav, hideServiceGroupsNav, hideServicesNav, hideContinueBooking, returnToService, returnToAvailability, hideBreadCrumbNav.</b> If you are using these fields, please adjust your code to handle the deprecation or let us know by submitting a ticket to: <b><i>support@onsched.com</i></b> as we do not want to interrupt your existing workflows.</p>',
      operationId: 'getSetupV1Locations',
    },
  })
  .post('/setup/v1/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LocationInputModel',
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Create Location',
      description:
        '<p>Use this endpoint to <b>Create</b> a new business location. The result is a business location object with a GUID assigned to the location.</p>\r\n<p>The <b>name</b> and <b>timezoneName</b> fields are required. The <b>timezoneName</b> must be expressed as an IANA Timezone e.g., <i>America/New_York</i>. Refer to: <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">Timezone Wiki</a> for a listing of IANA time zones.</p>\r\n<p>\r\n  <b>Business hours</b> are set by defining the <b>startTime</b> and <b>endTime</b> values for each day available/open. All days of the week must be provided when setting availability. Days are defined as <b>sun, mon, tue, wed, thu, fri and sat</b>. Start and End Times are entered in <b>military format. e.g., 800 is 8:00am, 2230 is 10:30pm</b>. If there is no physical location and the business hours are irrelevant, set the hours to open 24 hours by setting startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0. </p>\r\n<p>\r\n  <b>Settings</b> can be set here. Booking timer minutes, book ahead restrictions and customer bookings per day are all available here. Please read about the settings scope parameter before setting these values as it may simplify your process.</p>\r\n<p>\r\n  <b>Settings Scope</b> can be set to the company or the business location level. You can have all locations use the same company level settings or individual business locations can define their own, business location scope. If you want to use the company settings throughout all locations, do not pass in <b>settings element</b>. To create business location scoped settings, pass in the <b>settings element</b> with the field values defined in the post body. </p>\r\n<p>\r\n  <b>Appointment Reminders</b> Reminder values are used to define how many hours, days, or weeks (interval value) prior to the appointment to send the reminder. <b>Interval</b> values are used to define the reminder interval: <b>1 = Hours</b>, <b>2 = Days</b> and <b>3 = Weeks</b>. The reminder fields are numbers. If you are using the hours interval, use a number from 1 to 24.</p>\r\n<p>Example 1: <b>emailFirstReminder:  1, emailFirstReminderInterval:  2</b> - results in 1st reminder being sent <b>1 Day before</b> the appointment time.</p>\r\n<p>Example 2: <b>emailSecondReminder: 3, emailSecondReminderInterval: 1</b> - results in 2nd reminder being sent <b>3 Hours before</b> the appointment time.</p>\r\n<p>\r\n  <b>IMPORTANT DEPRECATION NOTICE</b>: The following online settings parameters were intended for internal use in our Portal application only. They will be deprecated on <b>OCTOBER 15, 2022</b>. These fields are currently part of the <b>SETTINGS</b> object in all location endpoints: <b>businessId, enabled, familyMembersEnabled, serviceLabel, resourceLabel, resourceAnyLabel, resourceSelection, liveMode, formFlow, availabilityForm, showServiceGroups, showOnSchedLogo, showBusinessLogo, disableAuthorization, hideNavBar, hideLocationNav, hideServiceGroupsNav, hideServicesNav, hideContinueBooking, returnToService, returnToAvailability, hideBreadCrumbNav.</b> If you are using these fields, please adjust your code to handle the deprecation or let us know by submitting a ticket to: <b><i>support@onsched.com</i></b> as we do not want to interrupt your existing workflows.</p>',
      operationId: 'postSetupV1Locations',
    },
  })
  .post('/setup/v1/locations/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LocationsInputModel',
    response: { 200: SetupModel.postSetupV1LocationsBulkResponse200 },
    detail: {
      tags: ['Locations'],
      summary: 'Create Locations Bulk',
      description:
        '<p>Use this endpoint to <b>Create Bulk</b> business locations. The posted list of locations cannot exceed 100 location objects per transaction for performance purposes. The result is a list of new business location objects with a GUID assigned to each location.</p>\r\n<p>The <b>name</b> and <b>timezoneName</b> fields are required. The <b>timezoneName</b> must be expressed as an IANA Timezone e.g., <i>America/New_York</i>. Refer to: <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">Timezone Wiki</a> for a listing of IANA time zones.</p>\r\n<p>\r\n  <b>Business hours</b> are set by defining the <b>startTime</b> and <b>endTime</b> values for each day available/open. All days of the week must be provided when setting availability. Days are defined as <b>sun, mon, tue, wed, thu, fri and sat</b>. Start and End Times are entered in <b>military format. e.g., 800 is 8:00am, 2230 is 10:30pm</b>. If there is no physical location and the business hours are irrelevant, set the hours to open 24 hours by setting startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0. </p>\r\n<p>\r\n  <b>Settings</b> can be set here. Booking timer minutes, book ahead restrictions and customer bookings per day are all available here. Please read about the settings scope parameter before setting these values as it may simplify your process.</p>\r\n<p>\r\n  <b>Settings Scope</b> can be set to the company or the business location level. You can have all locations use the same company level settings or individual business locations can define their own, business location scope. If you want to use the company settings throughout all locations, do not pass in <b>settings element</b>. To create business location scoped settings, pass in the <b>settings element</b> with the field values defined in the post body. </p>\r\n<p>\r\n  <b>Appointment Reminders</b> Reminder values are used to define how many hours, days, or weeks (interval value) prior to the appointment to send the reminder. <b>Interval</b> values are used to define the reminder interval: <b>1 = Hours</b>, <b>2 = Days</b> and <b>3 = Weeks</b>. The reminder fields are numbers. If you are using the hours interval, use a number from 1 to 24.</p>\r\n<p>Example 1: <b>emailFirstReminder:  1, emailFirstReminderInterval:  2</b> - results in 1st reminder being sent <b>1 Day before</b> the appointment time.</p>\r\n<p>Example 2: <b>emailSecondReminder: 3, emailSecondReminderInterval: 1</b> - results in 2nd reminder being sent <b>3 Hours before</b> the appointment time.</p>\r\n<p>\r\n  <b>IMPORTANT DEPRECATION NOTICE</b>: The following online settings parameters were intended for internal use in our Portal application only. They will be deprecated on <b>OCTOBER 15, 2022</b>. These fields are currently part of the <b>SETTINGS</b> object in all location endpoints: <b>businessId, enabled, familyMembersEnabled, serviceLabel, resourceLabel, resourceAnyLabel, resourceSelection, liveMode, formFlow, availabilityForm, showServiceGroups, showOnSchedLogo, showBusinessLogo, disableAuthorization, hideNavBar, hideLocationNav, hideServiceGroupsNav, hideServicesNav, hideContinueBooking, returnToService, returnToAvailability, hideBreadCrumbNav.</b> If you are using these fields, please adjust your code to handle the deprecation or let us know by submitting a ticket to: <b><i>support@onsched.com</i></b> as we do not want to interrupt your existing workflows.</p>',
      operationId: 'postSetupV1LocationsBulk',
    },
  })
  .get('/setup/v1/locations/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1LocationsServicesByIdParams,
    response: { 200: 'BusinessServiceViewModel', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Locations'],
      summary: 'Get Linked Service',
      description:
        '<p>Use this endpoint to <b>Get a Linked Service</b>. A valid <b>locationService id</b> is required.</p>',
      operationId: 'getSetupV1LocationsServicesById',
    },
  })
  .delete('/setup/v1/locations/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1LocationsServicesByIdParams,
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Unlink Service',
      description:
        '<p>Use this endpoint to <b>Unlink</b> a location service from a business location. A valid <b>locationService id</b> is required. Find location services by using the <i>GET ​/setup​/v1​/locations​/{id}​/services</i> endpoint. </p>',
      operationId: 'deleteSetupV1LocationsServicesById',
    },
  })
  .get('/setup/v1/locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1LocationsByIdParams,
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Get Location',
      description:
        "<p>Use this endpoint to return a <b>Location</b> object. A valid <b>location id</b> is required. If not specified, the business location defaults to the primary business location. Find all business location id's, by using the <i>GET /consumer/v1/locations</i> endpoint.</p>\r\n<p>\r\n  <b>IMPORTANT DEPRECATION NOTICE</b>: The following online settings parameters were intended for internal use in our Portal application only. They will be deprecated on <b>OCTOBER 15, 2022</b>. These fields are currently part of the <b>SETTINGS</b> object in all location endpoints: <b>businessId, enabled, familyMembersEnabled, serviceLabel, resourceLabel, resourceAnyLabel, resourceSelection, liveMode, formFlow, availabilityForm, showServiceGroups, showOnSchedLogo, showBusinessLogo, disableAuthorization, hideNavBar, hideLocationNav, hideServiceGroupsNav, hideServicesNav, hideContinueBooking, returnToService, returnToAvailability, hideBreadCrumbNav.</b> If you are using these fields, please adjust your code to handle the deprecation or let us know by submitting a ticket to: <b><i>support@onsched.com</i></b> as we do not want to interrupt your existing workflows.</p>",
      operationId: 'getSetupV1LocationsById',
    },
  })
  .put('/setup/v1/locations/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1LocationsByIdParams,
    query: SetupModel.putSetupV1LocationsByIdQuery,
    body: 'LocationUpdateModel',
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Update Location',
      description:
        '<p>Use this endpoint to <b>Update</b> a business location object. A valid business <b>location id</b> is required. The optional removeRegion query parameter can be used to remove the region relationship from the location.</p>\r\n<p>If the settings element is populated the scope will be set to the business location with the settings supplied. If your settings are uniform across all locations, then do not supply the settings element and the location will use the settings defined on the primary business location (company scoped). Company scoped settings cascade down to the locations. You can override any location that needs different settings by providing settings in the update model. Use the <i>PUT /setup/v1/locations/{id}/settings/scope/{settingsScope}</i> endpoint to change the settings scope only. This is typically used when switching from business location scope back to company.</p>\r\n<p>Refer to: <i><b>POST ​/setup​/v1​/locations</b></i> endpoint for details.</p>',
      operationId: 'putSetupV1LocationsById',
    },
  })
  .delete('/setup/v1/locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1LocationsByIdParams,
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Delete Location',
      description:
        '<p>Use this endpoint to <b>Delete</b> a business location. A valid business <b>location id</b> is required. The location is not permanently deleted and can be recovered by using the <i>PUT /setup​/v1​/locations​/{id}​/recover</i> endpoint.</p>',
      operationId: 'deleteSetupV1LocationsById',
    },
  })
  .get('/setup/v1/locations/:id/appointmentreminders', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1LocationsByIdAppointmentremindersParams,
    response: { 200: 'AppointmentReminderViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Get Reminders',
      description:
        '<p>Use this endpoint to <b>Get Email and SMS appointment reminder settings</b> for the requested location. A valid business <b>location id</b> is required. </p>',
      operationId: 'getSetupV1LocationsByIdAppointmentreminders',
    },
  })
  .put('/setup/v1/locations/:id/appointmentreminders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1LocationsByIdAppointmentremindersParams,
    body: 'AppointmentRemindersInputModel',
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Update Reminders',
      description:
        '<p>Use this endpoint to <b>Update</b> Email and SMS appointment reminder settings for the requested location. A valid business <b>location id</b> is required. </p>\r\n<p>\r\n  <b>Appointment Reminders</b> Reminder values are used to define how many hours, days, or weeks (interval value) prior to the appointment to send the reminder. <b>Interval</b> values are used to define the reminder interval: <b>1 = Hours</b>, <b>2 = Days</b> and <b>3 = Weeks</b>. The reminder fields are numbers. If you are using the hours interval, use a number from 1 to 24.</p>\r\n<p>Example 1: <b>emailFirstReminder:  1, emailFirstReminderInterval:  2</b> - results in 1st reminder being sent <b>1 Day before</b> the appointment time.</p>\r\n<p>Example 2: <b>emailSecondReminder: 3, emailSecondReminderInterval: 1</b> - results in 2nd reminder being sent <b>3 Hours before</b> the appointment time.</p>',
      operationId: 'putSetupV1LocationsByIdAppointmentreminders',
    },
  })
  .delete('/setup/v1/locations/:id/deleteallimages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1LocationsByIdDeleteallimagesParams,
    query: SetupModel.deleteSetupV1LocationsByIdDeleteallimagesQuery,
    response: { 200: SetupModel.deleteSetupV1LocationsByIdDeleteallimagesResponse200 },
    detail: {
      tags: ['Locations'],
      summary: 'Delete All Location Images',
      description:
        '<p>Use this endpoint to <b>Delete All</b> location images from the location blob storage container. An option exists to use upper case for matching the subdirectory name. Legacy apps stored pics using upper case while the API uses lower case names.</p>',
      operationId: 'deleteSetupV1LocationsByIdDeleteallimages',
    },
  })
  .delete('/setup/v1/locations/:id/deleteimage', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1LocationsByIdDeleteimageParams,
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Delete Location Image',
      description:
        '<p>Use this endpoint to <b>Delete</b> a previously uploaded location image. A valid business <b>location id</b> is required.</p>',
      operationId: 'deleteSetupV1LocationsByIdDeleteimage',
    },
  })
  .get('/setup/v1/locations/:id/email/templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1LocationsByIdEmailTemplatesParams,
    response: { 200: 'EmailTemplateListViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'List Email Templates',
      description:
        '<p>Use this endpoint to return a <b>List of Email Templates</b> that are provided and may be customized. If the template has been customized, the customized property is true. The scope parameter indicates if the email template has been customized. This endpoint returns <b>only company level templates</b>, so the scope is always company.</p>',
      operationId: 'getSetupV1LocationsByIdEmailTemplates',
    },
  })
  .post('/setup/v1/locations/:id/email/templates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1LocationsByIdEmailTemplatesParams,
    body: 'EmailTemplateInputModel',
    response: { 200: 'ContentResult' },
    detail: {
      tags: ['Locations'],
      summary: 'Create Custom Template',
      description:
        '<p>Use this endpoint to a <b>Create</b> a Custom Email Template. You must convert the content to a base64 encoded string. Updates to the primary business location create company scoped custom templates. Updates to non-primary business locations create business location scoped custom templates. The master template cannot be updated with this endpoint.</p>\r\n<p>The email template endpoints work a little differently than most. There are no endpoints to update the templates, we use the post endpoint to create a custom template instead. This endpoint creates a new email template that will be used instead. If you delete it, you are deleting the custom template you created and the original default template created by OnSched will be reactivated.</p>',
      operationId: 'postSetupV1LocationsByIdEmailTemplates',
    },
  })
  .get('/setup/v1/locations/:id/email/templates/master', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1LocationsByIdEmailTemplatesMasterParams,
    response: { 200: 'MasterEmailTemplateSettingsViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Get Master Template Settings',
      description:
        '<p>Use this endpoint to get <b>Master Email Template Settings</b>. A valid business <b>location id</b> is required. Settings exist for showing or hiding panels and for changing color schemes. </p>',
      operationId: 'getSetupV1LocationsByIdEmailTemplatesMaster',
    },
  })
  .post('/setup/v1/locations/:id/email/templates/master', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1LocationsByIdEmailTemplatesMasterParams,
    body: 'MasterTemplateSettingsInputModel',
    response: { 200: 'MasterEmailTemplateSettingsViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Create Master Template Settings',
      description:
        '<p>Use this endpoint to <b>Create Custom Master Email Template Settings</b>. A valid business <b>location id</b> is required. Settings exist for showing or hiding email panels and for changing color schemes. Use the <i>GET ​/setup​/v1​/locations​/{id}​/email​/templates​/masterSettings</i> endpoint to display the settings offered. Changes to the Master Template Settings will be reflected in all business locations associated with this company. </p>\r\n<p>The email template endpoints work a little differently than most. There are no endpoints to update the templates, we use the post endpoint to create a custom template instead. This endpoint creates a new custom Master Template Settings file that will be used instead. If you delete it, you are deleting the custom template settings you created and the original default Master Template created by OnSched would be reactivated.</p>',
      operationId: 'postSetupV1LocationsByIdEmailTemplatesMaster',
    },
  })
  .delete('/setup/v1/locations/:id/email/templates/master', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1LocationsByIdEmailTemplatesMasterParams,
    response: { 200: 'MasterEmailTemplateSettingsViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Delete Master Template Settings',
      description:
        '<p>Use this endpoint to <b>Delete Custom Master Email Template Settings</b>. A valid business <b>location id</b> is required. Deleting a custom master email template will reactivate the original default OnSched template settings.</p>',
      operationId: 'deleteSetupV1LocationsByIdEmailTemplatesMaster',
    },
  })
  .get('/setup/v1/locations/:id/email/templates/:templateName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1LocationsByIdEmailTemplatesByTemplateNameParams,
    response: { 200: 'ContentResult' },
    detail: {
      tags: ['Locations'],
      summary: 'Get Email Template',
      description:
        "<p>Use this endpoint to return the requested <b>Email Template</b>. The template is from the primary business location. If it wasn't customized the default template is returned. The response content is in html format. A valid <b>emailTemplate name</b> is required. Find template names by using the <i>GET ​/setup​/v1​/locations​/{id}​/email​/templates</i> endpoint. Note: The master template cannot be accessed here. </p>",
      operationId: 'getSetupV1LocationsByIdEmailTemplatesByTemplateName',
    },
  })
  .delete('/setup/v1/locations/:id/email/templates/:templateName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1LocationsByIdEmailTemplatesByTemplateNameParams,
    response: { 200: 'ContentResult' },
    detail: {
      tags: ['Locations'],
      summary: 'Delete Custom Template',
      description:
        '<p>Use this endpoint to <b>Delete</b> a Custom Email Template that was previously created. A valid business <b>location id</b> and email <b>templateName</b> are required. Deleting a custom email template will revert the template back to its default originally created by OnSched. Changes will be reflected in all business locations associated with this company.</p>\r\n<p>The email template endpoints work a little differently than most. When you delete you are deleting the custom template you created, and the original default Email Template created by OnSched will be reactivated.</p>',
      operationId: 'deleteSetupV1LocationsByIdEmailTemplatesByTemplateName',
    },
  })
  .post('/setup/v1/locations/:id/google/service/account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1LocationsByIdGoogleServiceAccountParams,
    body: 'GoogleServiceAccountCreds',
    response: { 200: 'GoogleServiceAccountCreds' },
    detail: {
      tags: ['Locations'],
      summary: 'Create Google Cal Access',
      description:
        '<p>Use this endpoint to <b>Authorize Access</b> to google calendar users in your organization. You must create/have a Google Service account as an admin of your GSuite, then save the credentials as a Json Key file. This <b>Json Key</b> and a valid business <b>location id</b> are required. </p>',
      operationId: 'postSetupV1LocationsByIdGoogleServiceAccount',
    },
  })
  .delete('/setup/v1/locations/:id/google/service/account', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1LocationsByIdGoogleServiceAccountParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Locations'],
      summary: 'Delete Google Cal Access',
      description:
        '<p>Use this endpoint to <b>Delete</b> authorized access to all google calendar users in your organization. Upon deletion Google Calendars will no longer be synced for resources.</p>',
      operationId: 'deleteSetupV1LocationsByIdGoogleServiceAccount',
    },
  })
  .put('/setup/v1/locations/:id/holidays/:holidayId/:closed', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1LocationsByIdHolidaysByHolidayIdByClosedParams,
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Update Location Holidays',
      description:
        '<p>Use this endpoint to <b>Update</b> Business Holidays as Opened or Closed. A valid business <b>location id</b> is required. If not specified, the business location defaults to the primary business location.</p>\r\n<p>Holidays are automatically defined with the initial Post Location endpoint and are based on country code. Find your location holiday codes by using the: <i>GET /setup​/v1​/locations​/{id}</i> endpoint. Change your holidays to open or closed by passing in the <b>holidayId</b> along with the <b>closed</b> boolean value to change the status of a specific holiday. Pass in an <b>asterisk *</b> for the holidayId then all business holidays will be set as defined.</p>',
      operationId: 'putSetupV1LocationsByIdHolidaysByHolidayIdByClosed',
    },
  })
  .put('/setup/v1/locations/:id/recover', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1LocationsByIdRecoverParams,
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Recover Location',
      description:
        '<p>Use this endpoint to <b>Recover</b> a deleted business location. A valid business <b>location id</b> is required.</p>',
      operationId: 'putSetupV1LocationsByIdRecover',
    },
  })
  .get('/setup/v1/locations/:id/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1LocationsByIdServicesParams,
    query: SetupModel.getSetupV1LocationsByIdServicesQuery,
    response: { 200: 'BusinessServiceListViewModel', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Locations'],
      summary: 'List Location Linked Services',
      description:
        '<p>Use this endpoint to return a list of <b>Location Linked Services</b>. A valid business <b>location id</b> is required. By default, there are no location linked services attached to a location. Refer to the: <i>POST /setup​/v1​/locations​/{id}​/services</i> for details. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1LocationsByIdServices',
    },
  })
  .post('/setup/v1/locations/:id/services', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1LocationsByIdServicesParams,
    body: SetupModel.postSetupV1LocationsByIdServicesBody,
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Create Linked Service',
      description:
        '<p>Use this endpoint to <b>Link Services</b> to a location object. A valid business <b>location id</b> is required. By default, there are <i>no services linked</i> to a location. </p>\r\n<p>Services are definable globally at the Company level and associated with the Primary Business Location, or at a Secondary Business Location. When accessing the Services endpoints, by default, API consumers are provided with a <b>combined</b> list of Services defined from both the Primary and Secondary Business Location.</p>\r\n<p>If necessary, the list of Service(s) provided can be cherry-picked/linked to <b>only include specific Service(s)</b> by using this endpoint. This allows for a subset of defined Services to be provided for a location.</p>\r\n<p>Supplying the list of services ids to cherry-pick/link to the location in the request body will explicitly define which Primary Location Services are offered by the specified business location.</p>',
      operationId: 'postSetupV1LocationsByIdServices',
    },
  })
  .delete('/setup/v1/locations/:id/services', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1LocationsByIdServicesParams,
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Delete Linked Services',
      description:
        '<p>Use this endpoint to <b>Delete All</b> location linked services from a business location. A valid business <b>location id</b> is required. </p>',
      operationId: 'deleteSetupV1LocationsByIdServices',
    },
  })
  .put('/setup/v1/locations/:id/settings/scope/:settingsScope', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1LocationsByIdSettingsScopeBySettingsScopeParams,
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Update Location Scope',
      description:
        '<p>Use this endpoint to <b>Update</b> a business locations online booking settings scope. A valid business <b>location id</b> is required.</p>\r\n<p>\r\n  <b>settingsScope</b> values are <b>0 = company scope, 1 = business location scope</b>. To inherit the online settings defined in the primary business location, then use value = 0 for company scope. Otherwise, to override the settings for a specific location then use value = 1 for business location scope. <b>Note</b>: You cannot change the settings scope of the Primary Business Location.</p>',
      operationId: 'putSetupV1LocationsByIdSettingsScopeBySettingsScope',
    },
  })
  .post('/setup/v1/locations/:id/uploadimage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1LocationsByIdUploadimageParams,
    body: 'ResourceImageInputModel',
    response: { 200: 'LocationViewModel' },
    detail: {
      tags: ['Locations'],
      summary: 'Upload Location Image',
      description:
        '<p>Use this endpoint to <b>Upload</b> an image to a location object. A valid business <b>location id</b> is required. You must convert the image to a <b>base64 encoded string</b> and pass that string as input along with your <b>filename</b>.</p>',
      operationId: 'postSetupV1LocationsByIdUploadimage',
    },
  })
  .get('/setup/v1/resourcegroups', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1ResourcegroupsQuery,
    response: { 200: 'ResourceGroupListViewModel' },
    detail: {
      tags: ['ResourceGroups'],
      summary: 'List Resource Groups',
      description:
        '<p>Use this endpoint to <b>List Resource Groups</b> for the specified location. If not specified, the business location defaults to the primary business location. <b>Name</b> is a required field.</p>\r\n<p>Use the offset and limit parameters to control the page start and size. Default offset is 0, limit is 20, maximum is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1Resourcegroups',
    },
  })
  .post('/setup/v1/resourcegroups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ResourceGroupInputModel',
    response: { 200: 'ResourceGroupViewModel' },
    detail: {
      tags: ['ResourceGroups'],
      summary: 'Create Resource Group',
      description:
        '<p>Use this endpoint to <b>Create</b> a resourceGroup object. Resource groups are used to categorize your resources.</p>',
      operationId: 'postSetupV1Resourcegroups',
    },
  })
  .get('/setup/v1/resourcegroups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ResourcegroupsByIdParams,
    response: { 200: 'ResourceGroupViewModel' },
    detail: {
      tags: ['ResourceGroups'],
      summary: 'Get Resource Group',
      description:
        "<p>Use this endpoint to return a <b>Resource Group</b> object. A valid <b>resourceGroup id</b> is required. Find resourceGroup id's by using the <i>GET setup/v1/resourceGroups</i> endpoint.</p>",
      operationId: 'getSetupV1ResourcegroupsById',
    },
  })
  .put('/setup/v1/resourcegroups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ResourcegroupsByIdParams,
    body: 'ResourceGroupUpdateModel',
    response: { 200: 'ResourceGroupViewModel' },
    detail: {
      tags: ['ResourceGroups'],
      summary: 'Update Resource Group',
      description:
        '<p>Use this endpoint to <b>Update</b> a resourceGroup object. A valid <b>resourceGroup id</b> is required. </p>',
      operationId: 'putSetupV1ResourcegroupsById',
    },
  })
  .delete('/setup/v1/resourcegroups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ResourcegroupsByIdParams,
    response: { 200: 'ResourceGroupViewModel' },
    detail: {
      tags: ['ResourceGroups'],
      summary: 'Delete Resource Group',
      description:
        '<p>Use this endpoint to <b>Delete</b> a resourceGroup object. A valid <b>resourceGroup id</b> is required. The resource group is not permanently deleted and can be recovered by using the <i>PUT ​/setup​/v1​/resourcegroups​/{id}​/recover</i> endpoint.</p>',
      operationId: 'deleteSetupV1ResourcegroupsById',
    },
  })
  .put('/setup/v1/resourcegroups/:id/recover', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ResourcegroupsByIdRecoverParams,
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['ResourceGroups'],
      summary: 'Recover Resource Group',
      description:
        '<p>Use this endpoint to <b>Recover</b> a deleted resourceGroup object. A valid <b>resourceGroup id</b> is required.</p>',
      operationId: 'putSetupV1ResourcegroupsByIdRecover',
    },
  })
  .get('/setup/v1/resources', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1ResourcesQuery,
    response: { 200: 'ResourceListViewModel', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Resources'],
      summary: 'List Resources',
      description:
        '<p>Use this endpoint to return a <b>List of Resources</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1Resources',
    },
  })
  .post('/setup/v1/resources', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SetupModel.postSetupV1ResourcesQuery,
    body: 'ResourceInputModel',
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Create Resource',
      description:
        '<p>Use this endpoint to <b>Create</b> a new resource.</p>\r\n<p>Required Fields: <b>Email Address</b> and <b>Name</b></p>\r\n<p>Providing a single or many serviceId(s) in the service array will result the resource explicitly being available to provide those services only. While passing in an empty array will result in all services being available to the resources. This includes all company and business scoped services. See the <i>POST ​/setup​/v1​/resources​/{id}​/services</i> endpoint for details about explicitly linking services.</p>\r\n<p>Set the resource availability type by using the <b>recurringAvailability</b> flag. Set recurringAvailability to <b>True</b> for <b>Weekly Availability</b> or <b>False</b> for <b>Resource Allocations</b>.</p>',
      operationId: 'postSetupV1Resources',
    },
  })
  .get('/setup/v1/resources/allocations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ResourcesAllocationsByIdParams,
    response: { 200: 'ResourceAllocationViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Get Allocation',
      description:
        '<p>Use this endpoint to return a <b>Resource Allocation</b>. A valid <b>resourceAllocation id</b> is required. </p>',
      operationId: 'getSetupV1ResourcesAllocationsById',
    },
  })
  .put('/setup/v1/resources/allocations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ResourcesAllocationsByIdParams,
    body: 'ResourceAllocationUpdateModel',
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Update Allocation',
      description:
        '<p>Use this endpoint to <b>Update</b> a resource allocation. A valid <b>resourceAllocation id</b> is required. Refer to the <i>POST /setup/v1/resources/{id}/allocations</i> endpoint for details.</p>',
      operationId: 'putSetupV1ResourcesAllocationsById',
    },
  })
  .delete('/setup/v1/resources/allocations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ResourcesAllocationsByIdParams,
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Delete Allocation',
      description:
        '<p>Use this endpoint to <b>Delete</b> a Resource Allocation. A valid <b>resourceAllocation id</b> is required.</p>',
      operationId: 'deleteSetupV1ResourcesAllocationsById',
    },
  })
  .put('/setup/v1/resources/block/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ResourcesBlockByIdParams,
    body: 'ResourceBlockUpdateModel',
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Update Block',
      description:
        '<p>Use this endpoint to <b>Update</b> a Resource Block. A valid <b>resourceBlock id</b> is required. Refer to the <i>POST ​/setup​/v1​/resources​/{id}​/block</i> endpoint for fieldnames and details.</p>',
      operationId: 'putSetupV1ResourcesBlockById',
    },
  })
  .delete('/setup/v1/resources/block/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ResourcesBlockByIdParams,
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Delete Block',
      description:
        '<p>Use this endpoint to <b>Delete</b> a Resource Block. A valid <b>resourceBlock id</b> is required.</p>',
      operationId: 'deleteSetupV1ResourcesBlockById',
    },
  })
  .get('/setup/v1/resources/blocks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ResourcesBlocksByIdParams,
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Get Block',
      description:
        '<p>Use this endpoint to <b>Get</b> a Resource Block. A valid <b>resourceBlock id</b> is required.</p>',
      operationId: 'getSetupV1ResourcesBlocksById',
    },
  })
  .put('/setup/v1/resources/bulk', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SetupModel.putSetupV1ResourcesBulkQuery,
    body: 'ResourcesUpdateModel',
    response: { 200: SetupModel.putSetupV1ResourcesBulkResponse200 },
    detail: {
      tags: ['Resources'],
      summary: 'Update Resources Bulk',
      description:
        "<p>Use this endpoint to <b>Bulk Update</b> resources. Valid <b>resource id's</b> are required. The list of resources cannot exceed 100 resource objects per transaction for performance purposes.</p>\r\n<p>Required Fields: <b>Email Address</b> and <b>Name</b></p>\r\n<p>Providing a single or many serviceId(s) in the service array will result the resource explicitly being available to provide those services only. While passing in an empty array will result in all services being available to the resources. This includes all company and business scoped services. See the <i>POST ​/setup​/v1​/resources​/{id}​/services</i> endpoint for details about explicitly linking services.</p>\r\n<p>Set the resource availability type by using the <b>recurringAvailability</b> flag. Set recurringAvailability to <b>True</b> for <b>Weekly Availability</b> or <b>False</b> for <b>Resource Allocations</b>.</p>",
      operationId: 'putSetupV1ResourcesBulk',
    },
  })
  .post('/setup/v1/resources/bulk', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SetupModel.postSetupV1ResourcesBulkQuery,
    body: 'ResourcesInputModel',
    response: { 200: SetupModel.postSetupV1ResourcesBulkResponse200 },
    detail: {
      tags: ['Resources'],
      summary: 'Create Resources Bulk',
      description:
        '<p>Use this endpoint to <b>Bulk Create</b> resources. Valid <b>resource ids</b> are required. The posted list of resources cannot exceed 100 resource objects per transaction for performance purposes.</p>\r\n<p>Required Fields: <b>Email Address</b> and <b>Name</b></p>\r\n<p>Providing a single or many serviceId(s) in the service array will result the resource explicitly being available to provide those services only. While passing in an empty array will result in all services being available to the resources. This includes all company and business scoped services. See the <i>POST ​/setup​/v1​/resources​/{id}​/services</i> endpoint for details about explicitly linking services.</p>\r\n<p>Set the resource availability type by using the <b>recurringAvailability</b> flag. Set recurringAvailability to <b>True</b> for <b>Weekly Availability</b> or <b>False</b> for <b>Resource Allocations</b>.</p>',
      operationId: 'postSetupV1ResourcesBulk',
    },
  })
  .get('/setup/v1/resources/timezones', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemTimezoneViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Get Time Zones',
      description: '<p>Use this endpoint to return a <b>List of Time Zones</b>.</p>',
      operationId: 'getSetupV1ResourcesTimezones',
    },
  })
  .get('/setup/v1/resources/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ResourcesByIdParams,
    query: SetupModel.getSetupV1ResourcesByIdQuery,
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Get Resource',
      description:
        "<p>Use this endpoint to return a <b>Resource</b> object. A valid <b>resource id</b> is required. Find resource id's by using the: <i>GET /setup/v1/resources</i> endpoint.</p>",
      operationId: 'getSetupV1ResourcesById',
    },
  })
  .put('/setup/v1/resources/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ResourcesByIdParams,
    query: SetupModel.putSetupV1ResourcesByIdQuery,
    body: 'ResourceUpdateModel',
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Update Resource',
      description:
        '<p>Use this endpoint to <b>Update</b> a resource. A valid <b>resource id</b> is required.</p>\r\n<p>Required Fields: <b>Email Address</b> and <b>Name</b></p>\r\n<p>Providing a single or many serviceId(s) in the service array will result the resource explicitly being available to provide those services only. While passing in an empty array will result in all services being available to the resources. This includes all company and business scoped services. See the <i>POST ​/setup​/v1​/resources​/{id}​/services</i> endpoint for details about explicitly linking services.</p>\r\n<p>Set the resource availability type by using the <b>recurringAvailability</b> flag. Set recurringAvailability to <b>True</b> for <b>Weekly Availability</b> or <b>False</b> for <b>Resource Allocations</b>.</p>',
      operationId: 'putSetupV1ResourcesById',
    },
  })
  .delete('/setup/v1/resources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ResourcesByIdParams,
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Delete Resource',
      description:
        '<p>Use this endpoint to <b>Delete</b> a resource. The resource is not permanently deleted and can be recovered. A valid <b>resource id</b> is required.</p>',
      operationId: 'deleteSetupV1ResourcesById',
    },
  })
  .get('/setup/v1/resources/:id/allocations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ResourcesByIdAllocationsParams,
    query: SetupModel.getSetupV1ResourcesByIdAllocationsQuery,
    response: {
      200: 'ResourceAllocationListViewModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Resources'],
      summary: 'List Resource Allocations',
      description:
        "<p>Use this endpoint to return a list of <b>Resource Allocations</b> for a specified resource. We recommend using allocations if a resource's schedule changes frequently from day to day or week to week. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>",
      operationId: 'getSetupV1ResourcesByIdAllocations',
    },
  })
  .post('/setup/v1/resources/:id/allocations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1ResourcesByIdAllocationsParams,
    body: 'ResourceAllocationInputModel',
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Create Allocation',
      description:
        '<p>Use this endpoint to <b>Create</b> a resource allocation for a resource. A valid <b>resource id</b> is required.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>. Resource allocations can be set to specific time ranges or for the whole day by setting startTime=0 and endTime=2400. They can repeat for a specific date range instance or set to repeat at a specified frequency.</p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M </b>for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the allocation repeats. For example, an interval of 2 for a weekly allocation means that the allocation will repeat every 2nd week beginning at the day specified. A daily allocation with an interval of 10 means the allocation will repeat every 10 days. The interval property applies to all repeat frequencies.  <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY ALLOCATIONS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY ALLOCATIONS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b> is required and should be set to <b>“W”</b>. You must specify the <b>“weekdays”</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>.  For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the allocation date range.</p>\r\n<p>\r\n  <b>MONTHLY ALLOCATIONS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly. <b>monthDay</b> is the day of the month you want allocated.  If monthDay=’15’ this means to allocate the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on.  For <b>monthType M</b>, monthDay value contains 2 digits:  day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”.</p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
      operationId: 'postSetupV1ResourcesByIdAllocations',
    },
  })
  .get('/setup/v1/resources/:id/availability', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ResourcesByIdAvailabilityParams,
    response: { 200: 'ResourceAvailabilityViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'List Weekly Availability',
      description:
        "<p>Use this endpoint to view the <b>Weekly Availability</b> for a resource. The displayed available times are represented in the resource's timezone. The resource timezone can be set to any world timezone. If not provided, by default it is set to the Business timezone.</p>",
      operationId: 'getSetupV1ResourcesByIdAvailability',
    },
  })
  .put('/setup/v1/resources/:id/availability', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ResourcesByIdAvailabilityParams,
    body: 'AvailabilityInputModel',
    response: { 200: 'ResourceAvailabilityViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Update Weekly Availability',
      description:
        '<p>Use this endpoint to <b>Update</b> resource weekly availability. A valid <b>resource id</b> is required. The availability day entries are created when a resource object is created.</p>\r\n<p>To update weekly availability hours, all days of the week must be provided. Days are defined as <b>sun, mon, tue, wed, thu, fri</b> and <b>sat</b>. The <b>startTime</b> and <b>endTime</b> fields are entered in <b>military format. e.g., 800 is 8:00am, 2230 is 10:30pm</b>. We support 24-hour availability, set startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0.</p>\r\n<p>If you require times in between specified hours to be unavailable, use the resource blocks endpoints. Times entered represent the timezone of the resource. Resources can be set to any world timezone. </p>',
      operationId: 'putSetupV1ResourcesByIdAvailability',
    },
  })
  .post('/setup/v1/resources/:id/block', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1ResourcesByIdBlockParams,
    body: 'ResourceBlockInputModel',
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Create Block',
      description:
        '<p>Use this endpoint to <b>Create</b> a Resource Block. A valid <b>resource id</b> is required.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>.</p>\r\n<p>Resource blocks can be set to specific time ranges or for the whole day. Use the <b>AllDay</b> setting to create an all-day block. <b>AllDay</b> will automatically set startTime to 0 and endTime to 2400.</p>\r\n<p>Resource blocks can be for a specific date range instance or set to repeat at a specified frequency. </p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M</b> for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the block repeats. For example, an interval of 2 for a weekly block means that the block will repeat every 2nd week beginning at the day specified. A daily block with an interval of 10 means the block will repeat every 10 days. The interval property applies to all repeat frequencies. <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY BLOCKS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY BLOCKS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b> is required and should be set to <b>“W”</b>.  You must specify the <b>weekdays</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>. For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the block date range.</p>\r\n<p>\r\n  <b>MONTHLY BLOCKS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly, <b>monthDay</b> is the day of the month you want blocked.  If monthDay=’15’ this means to block the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on. For <b>monthType M</b>, monthDay value contains 2 digits: day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”. </p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
      operationId: 'postSetupV1ResourcesByIdBlock',
    },
  })
  .get('/setup/v1/resources/:id/blocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ResourcesByIdBlocksParams,
    query: SetupModel.getSetupV1ResourcesByIdBlocksQuery,
    response: { 200: 'ResourceBlockListViewModel', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Resources'],
      summary: 'List Resource Blocks',
      description:
        '<p>Use this endpoint to return a list of <b>Resource Blocks</b>. A valid <b>resource id</b> is required. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1ResourcesByIdBlocks',
    },
  })
  .get(
    '/setup/v1/resources/:id/calendar/auth/google/:googleEmailAddress',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: SetupModel.getSetupV1ResourcesByIdCalendarAuthGoogleByGoogleEmailAddressParams,
      query: SetupModel.getSetupV1ResourcesByIdCalendarAuthGoogleByGoogleEmailAddressQuery,
      response: { 200: 'CalendarAuthViewModel' },
      detail: {
        tags: ['Resources'],
        summary: 'Get Resource Google URL',
        description:
          '<p>Use this endpoint to return the <b>Resources Google Calendar Authorization URL</b>. A valid <b>resource id</b> and <b>Google Email Address</b> are required.</p>',
        operationId: 'getSetupV1ResourcesByIdCalendarAuthGoogleByGoogleEmailAddress',
      },
    },
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/outlook/:outlookEmailAddress',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: SetupModel.getSetupV1ResourcesByIdCalendarAuthOutlookByOutlookEmailAddressParams,
      query: SetupModel.getSetupV1ResourcesByIdCalendarAuthOutlookByOutlookEmailAddressQuery,
      response: { 200: 'CalendarAuthViewModel' },
      detail: {
        tags: ['Resources'],
        summary: 'Get Resource Outlook URL',
        description:
          '<p>Use this endpoint to return the <b>Resources Outlook Calendar Authorization URL</b>. A valid <b>resource id</b> and <b>Outlook Email Address</b> are required.</p>',
        operationId: 'getSetupV1ResourcesByIdCalendarAuthOutlookByOutlookEmailAddress',
      },
    },
  )
  .delete('/setup/v1/resources/:id/deleteimage', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ResourcesByIdDeleteimageParams,
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Delete Resource Image',
      description:
        '<p>Use this endpoint to permanently <b>Delete</b> a previously uploaded resource image. A valid <b>resource id</b> is required.</p>',
      operationId: 'deleteSetupV1ResourcesByIdDeleteimage',
    },
  })
  .put('/setup/v1/resources/:id/reassign/appointments/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ResourcesByIdReassignAppointmentsByResourceIdParams,
    query: SetupModel.putSetupV1ResourcesByIdReassignAppointmentsByResourceIdQuery,
    response: {
      200: SetupModel.putSetupV1ResourcesByIdReassignAppointmentsByResourceIdResponse200,
    },
    detail: {
      tags: ['Resources'],
      summary: 'Reassign Resource',
      description:
        "<p>Use this endpoint to <b>Reassign</b> appointments from one resource to another. If the startDate is not supplied, the default is today's date + 1 day; If the endDate is not supplied, all future appointments from the start date will be reassigned. If the calendar id is not supplied the default is the primary calendar of the location.</p>",
      operationId: 'putSetupV1ResourcesByIdReassignAppointmentsByResourceId',
    },
  })
  .put('/setup/v1/resources/:id/recover', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ResourcesByIdRecoverParams,
    query: SetupModel.putSetupV1ResourcesByIdRecoverQuery,
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Recover Resource',
      description:
        '<p>Use this endpoint to <b>Recover</b> a deleted resource. A valid <b>resource id</b> is required.</p>',
      operationId: 'putSetupV1ResourcesByIdRecover',
    },
  })
  .put('/setup/v1/resources/:id/services', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ResourcesByIdServicesParams,
    body: SetupModel.putSetupV1ResourcesByIdServicesBody,
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Update Linked Services',
      description:
        '<p>Use this endpoint to <b>Update</b> the linked services of a Resource. A valid <b>resource id</b> is required.</p>\r\n<p>Updating services with this endpoint will update the linked services available to the resource. Only those services will be available to the resource.</p>\r\n<p>\r\n  <b>Note:</b> This is a destructive process, any existing linked services will be removed and replaced with the list of services supplied here. Provide the resources complete list of services when using this endpoint.</p>',
      operationId: 'putSetupV1ResourcesByIdServices',
    },
  })
  .post('/setup/v1/resources/:id/services', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1ResourcesByIdServicesParams,
    body: SetupModel.postSetupV1ResourcesByIdServicesBody,
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Create Linked Services',
      description:
        '<p>Use this endpoint to explicitly <b>Link Services</b> to a Resource. A valid <b>resource id</b> is required.</p>\r\n<p>\r\n  <b>Note:</b> By default, the services array is empty which signifies that all services are provided by the resource. Linking services here will add to the linked service(s) array available to this resource. This will limit the services available to the resource.</p>\r\n<p>You cannot post services that already exist in the array, you can only add new ones. Use the <i>PUT ​/setup​/v1​/resources​/{id}​/services</i> endpoint to update the entire list.</p>',
      operationId: 'postSetupV1ResourcesByIdServices',
    },
  })
  .delete('/setup/v1/resources/:id/services', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ResourcesByIdServicesParams,
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Delete Linked Services',
      description:
        '<p>Use this endpoint to <b>Delete</b> linked services from a Resource, i.e. unlink the services. A valid <b>resource id</b> is required. Once deleted, all services become available to the resource.</p>',
      operationId: 'deleteSetupV1ResourcesByIdServices',
    },
  })
  .post('/setup/v1/resources/:id/uploadimage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1ResourcesByIdUploadimageParams,
    body: 'ResourceImageInputModel',
    response: { 200: 'ResourceViewModel' },
    detail: {
      tags: ['Resources'],
      summary: 'Upload Resource Image',
      description:
        '<p>Use this endpoint to <b>Upload</b> a resource image to the resource. A valid <b>resource id</b> is required. You must convert the image to a <b>base64 encoded string</b> and pass that string as input along with your <b>filename</b>.</p>',
      operationId: 'postSetupV1ResourcesByIdUploadimage',
    },
  })
  .get('/setup/v1/servicegroups', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1ServicegroupsQuery,
    response: { 200: 'ServiceGroupListViewModel' },
    detail: {
      tags: ['ServiceGroups'],
      summary: 'List Service Groups',
      description:
        '<p>Use this endpoint to return a list of <b>Service Groups</b> for the requested location. If no business location is specified it will default to the Primary Business Location of the company. Use the offset and limit parameters to control the page start and size. Default offset is 0, limit is 20, maximum is 100. Use the other query parameters to filter the results further.</p>',
      operationId: 'getSetupV1Servicegroups',
    },
  })
  .post('/setup/v1/servicegroups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ServiceGroupInputModel',
    response: { 200: 'ServiceGroupViewModel' },
    detail: {
      tags: ['ServiceGroups'],
      summary: 'Create Service Group',
      description:
        '<p>Use this endpoint to <b>Create</b> a Service Group. If no locationId is specified in the body, the business location will default to the primary business location. Service groups are used to categorize services. Service groups are optional and only make sense if you have multiple services that will be easier read if categorized. Only the service group Type of 0 is supported by the API. It defaults to 0 if not supplied.</p>',
      operationId: 'postSetupV1Servicegroups',
    },
  })
  .get('/setup/v1/servicegroups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ServicegroupsByIdParams,
    response: { 200: 'ServiceGroupViewModel' },
    detail: {
      tags: ['ServiceGroups'],
      summary: 'Get Service Group',
      description:
        "<p>Use this endpoint to return a <b>Service Group</b> object. A valid <b>serviceGroup id</b> is required. Find service group id's by using the <i>GET /setup/v1/serviceGroups</i> endpoint.</p>",
      operationId: 'getSetupV1ServicegroupsById',
    },
  })
  .put('/setup/v1/servicegroups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ServicegroupsByIdParams,
    body: 'ServiceGroupInputModel',
    response: { 200: 'ServiceGroupViewModel' },
    detail: {
      tags: ['ServiceGroups'],
      summary: 'Update Service Group',
      description:
        '<p>Use this endpoint to <b>Update</b> a Service Group object. A valid <b>serviceGroup id</b> is required. </p>',
      operationId: 'putSetupV1ServicegroupsById',
    },
  })
  .delete('/setup/v1/servicegroups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ServicegroupsByIdParams,
    response: { 200: 'ServiceGroupViewModel' },
    detail: {
      tags: ['ServiceGroups'],
      summary: 'Delete Service Group',
      description:
        '<p>Use this endpoint to <b>Delete</b> a Service Group object. A valid <b>serviceGroup id</b> is required. The service group is not permanently deleted and can be recovered by using the <i>PUT ​/setup​/v1​/servicegroups​/{id}​/recover</i> endpoint.</p>',
      operationId: 'deleteSetupV1ServicegroupsById',
    },
  })
  .put('/setup/v1/servicegroups/:id/recover', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ServicegroupsByIdRecoverParams,
    response: { 200: 'ServiceGroupViewModel' },
    detail: {
      tags: ['ServiceGroups'],
      summary: 'Recover Service Group',
      description:
        '<p>Use this endpoint to <b>Recover</b> a deleted Service Group. A valid <b>serviceGroup id</b> is required. </p>',
      operationId: 'putSetupV1ServicegroupsByIdRecover',
    },
  })
  .get('/setup/v1/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetupModel.getSetupV1ServicesQuery,
    response: { 200: 'ServiceListViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'List Services',
      description:
        '<p>Use this endpoint to return a <b>List of Service</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1Services',
    },
  })
  .post('/setup/v1/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ServiceInputModel',
    response: { 200: 'ServiceViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Create Service',
      description:
        '<p>Use this endpoint to <b>Create</b> a new service. If not specified, the business location defaults to the primary business location. Note: Posting a service to the Primary Business Location will scope as company scoped and make the service available to all locations. If you want a service to only be available from a specific location, include the business location id.</p>\r\n<p>Required fields: <b>Name</b> and <b>Duration</b></p>\r\n<p>The service <b>Type</b> is either, <b>1 = Appointment</b> or <b>2 = Event</b>. Default is 1 if not specified.</p>\r\n<p>For type = 1, Appointments - Create an availability entry for each weekday to provide the service for. <b>All days of the week must be provided when adding service availability.</b> Days are defined as <b>sun, mon, tue, wed, thu, fri</b> and <b>sat</b>. Start and End Times are entered in military format. e.g., 800 is 8:00am, 2230 is 10:30pm. If not provided, it defaults to the primary location business hours.</p>\r\n<p>We support 24-hour availability, set startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0. If you require times in between specified hours to be unavailable, use the service block endpoint at: <i>POST ​/setup​/v1​/services​/{id}​/block</i>.</p>\r\n<p>For type = 2, Events - Create service allocations for their availability. Refer to the: <i>POST /setup​/v1​/services​/{id}​/allocations</i> to set up service allocations for the event.</p>\r\n<p>Options are available for customer selected durations, for details: <a href="https://docs.onsched.com/docs/services-overview#variable-duration">Variable Duration Overview</a></p>\r\n<p>Additional parameters include but are not limited to bookingLimit, maxCapacity and maxGroupSize. For details: <a href="https://docs.onsched.com/docs/service-max-capacity">Service Limits Overview</a></p>',
      operationId: 'postSetupV1Services',
    },
  })
  .get('/setup/v1/services/allocations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ServicesAllocationsByIdParams,
    response: { 200: 'ServiceAllocationViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Get Allocation',
      description:
        '<p>Use this endpoint to <b>Get a Service Allocation</b>. A valid <b>serviceAllocation id</b> is required.</p>',
      operationId: 'getSetupV1ServicesAllocationsById',
    },
  })
  .put('/setup/v1/services/allocations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ServicesAllocationsByIdParams,
    body: 'ServiceAllocationUpdateModel',
    response: { 200: 'ServiceAllocationViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Update Allocation',
      description:
        '<p>Use this endpoint to <b>Update</b> a service allocation. A valid <b>serviceAllocation id</b> is required. Refer to the <i>POST /setup/v1/services/{id}/allocations</i> endpoint for fields names and details.</p>',
      operationId: 'putSetupV1ServicesAllocationsById',
    },
  })
  .delete('/setup/v1/services/allocations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ServicesAllocationsByIdParams,
    response: { 200: 'ServiceAllocationViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Delete Allocation',
      description:
        '<p>Use this endpoint to permanently <b>Delete</b> a service allocation. A valid <b>serviceAllocation id</b> is required.</p>',
      operationId: 'deleteSetupV1ServicesAllocationsById',
    },
  })
  .put('/setup/v1/services/block/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ServicesBlockByIdParams,
    body: 'ServiceBlockUpdateModel',
    response: { 200: 'ServiceBlockViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Update Block',
      description:
        '<p>Use this endpoint to <b>Update</b> a Service Block. A valid <b>serviceBlock id</b> is required.</p>',
      operationId: 'putSetupV1ServicesBlockById',
    },
  })
  .delete('/setup/v1/services/block/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ServicesBlockByIdParams,
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Delete Block',
      description:
        '<p>Use this endpoint to permanently <b>Delete</b> a Service Block. A valid <b>serviceBlock id</b> is required.</p>',
      operationId: 'deleteSetupV1ServicesBlockById',
    },
  })
  .get('/setup/v1/services/blocks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ServicesBlocksByIdParams,
    response: { 200: 'ResourceBlockViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Get Block',
      description:
        '<p>Use this endpoint to <b>Get a Service Block</b>. A valid <b>serviceBlock id</b> is required.</p>',
      operationId: 'getSetupV1ServicesBlocksById',
    },
  })
  .post('/setup/v1/services/calendar', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ServiceCalendarInputModel',
    response: { 200: 'ServiceCalendarViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Link Service to Calendar',
      description: '<p>Use this endpoint to <b>Link a Service</b> to a calendar. </p>',
      operationId: 'postSetupV1ServicesCalendar',
    },
  })
  .delete('/setup/v1/services/calendar/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ServicesCalendarByIdParams,
    response: { 200: 'ServiceCalendarViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Delete Service Links',
      description:
        '<p>Use this endpoint to <b>Delete</b> service links from the calendar specified. A valid <b>calendar id</b> is required.</p>',
      operationId: 'deleteSetupV1ServicesCalendarById',
    },
  })
  .get('/setup/v1/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ServicesByIdParams,
    response: { 200: 'ServiceViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Get Service',
      description:
        "<p>Use this endpoint to return a <b>Service</b> object. A valid <b>service id</b> is required. Find service id's by using the <i>GET /setup/v1/services</i> endpoint.</p>",
      operationId: 'getSetupV1ServicesById',
    },
  })
  .put('/setup/v1/services/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ServicesByIdParams,
    body: 'ServiceUpdateModel',
    response: { 200: 'ServiceViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Update Service',
      description:
        '<p>Use this endpoint to <b>Update</b> a service object. A valid <b>service id</b> is required.</p>',
      operationId: 'putSetupV1ServicesById',
    },
  })
  .delete('/setup/v1/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ServicesByIdParams,
    response: { 200: 'ServiceViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Delete Service',
      description:
        '<p>Use this endpoint to <b>Delete</b> a service object. A valid <b>service id</b> is required. The service is not permanently deleted and can be recovered by using the <i>PUT /setup​/v1​/services​/{id}​/recover</i> endpoint.</p>',
      operationId: 'deleteSetupV1ServicesById',
    },
  })
  .get('/setup/v1/services/:id/allocations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ServicesByIdAllocationsParams,
    query: SetupModel.getSetupV1ServicesByIdAllocationsQuery,
    response: {
      200: 'ServiceAllocationListViewModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Services'],
      summary: 'List Service Allocations',
      description:
        '<p>Use this endpoint to return a <b>List of Service Allocations</b> for a specified service. A valid <b>service id</b> is required. Service allocations are used for <b>Event type services only</b> where the events are offered on specific dates and times. Retrieve all allocations for a location by passing in 0 as the service id.</p>\r\n<p>The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1ServicesByIdAllocations',
    },
  })
  .post('/setup/v1/services/:id/allocations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1ServicesByIdAllocationsParams,
    body: 'ServiceAllocationInputModel',
    response: { 200: 'ServiceAllocationViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Create Allocation',
      description:
        '<p>Use this endpoint to <b>Create</b> a service allocation for a service. A valid <b>service id</b> is required. Service allocations are used for <b>Event type services only</b>. Service allocations allow you to specify the time(s) a service is available as opposed to using weekly availability which represents a weekly schedule, ie: Mon-Fri 9am-5pm.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>. Service allocations can be set to specific time ranges or for the whole day by setting startTime=0 and endTime=2400. Service allocations can repeat for a specific date range instance or set to repeat at a specified frequency.</p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M</b> for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the allocation repeats. For example, an interval of 2 for a weekly allocation means that the allocation will repeat every 2nd week beginning at the day specified. A daily allocation with an interval of 10 means the allocation will repeat every 10 days. The interval property applies to all repeat frequencies.  <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY ALLOCATIONS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY ALLOCATIONS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b> is required and should be set to <b>“W”</b>. You must specify the <b>“weekdays”</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>.  For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the allocation date range.</p>\r\n<p>\r\n  <b>MONTHLY ALLOCATIONS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly. <b>monthDay</b> is the day of the month you want allocated.  If monthDay=’15’ this means to allocate the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on.  For <b>monthType M</b>, monthDay value contains 2 digits:  day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”.</p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
      operationId: 'postSetupV1ServicesByIdAllocations',
    },
  })
  .post('/setup/v1/services/:id/allocations/bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1ServicesByIdAllocationsBulkParams,
    body: 'ServiceAllocationsInputModel',
    response: { 200: SetupModel.postSetupV1ServicesByIdAllocationsBulkResponse200 },
    detail: {
      tags: ['Services'],
      summary: 'Create Allocations Bulk',
      description:
        '<p>Use this endpoint to <b>Create</b> bulk service allocations. A valid <b>service id</b> is required. Use this endpoint only if you need to POST multiple service allocations in one transaction. For details refer to: <a href="POST ​/setup​/v1​/services​/{id}​/allocations">Post Service Allocation</a></p>',
      operationId: 'postSetupV1ServicesByIdAllocationsBulk',
    },
  })
  .get('/setup/v1/services/:id/availability', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ServicesByIdAvailabilityParams,
    response: { 200: 'ServiceAvailabilityViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Get Weekly Availability',
      description:
        '<p>Use this endpoint to return the <b>Weekly Service Availability</b> for an appointment service. A valid <b>service id</b> is required. Weekly availability is returned for services where the Type = 1. For event type services, where service Type = 2, refer to the <i>GET ​/setup​/v1​/services​/{id}​/allocations</i> endpoint.</p>',
      operationId: 'getSetupV1ServicesByIdAvailability',
    },
  })
  .put('/setup/v1/services/:id/availability', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ServicesByIdAvailabilityParams,
    body: 'AvailabilityInputModel',
    response: { 200: 'ServiceAvailabilityViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Update Weekly Availability',
      description:
        '<p>Use this endpoint to <b>Update</b> service weekly availability. A valid <b>service id</b> is required. The availability day entries are created when a service object is created.</p>\r\n<p>To update weekly availability hours, all days of the week must be provided. Days are defined as <b>sun, mon, tue, wed, thu, fri</b> and <b>sat</b>. The <b>startTime</b> and <b>endTime</b> fields are entered in <b>military format. e.g., 800 is 8:00am, 2230 is 10:30pm</b>. We support 24-hour availability, set startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0.</p>\r\n<p>If you require times in between specified hours to be unavailable, use the resource blocks endpoints. Times entered represent the timezone of the business location.</p>',
      operationId: 'putSetupV1ServicesByIdAvailability',
    },
  })
  .post('/setup/v1/services/:id/block', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1ServicesByIdBlockParams,
    body: 'ServiceBlockInputModel',
    response: { 200: 'ServiceBlockViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Create Block',
      description:
        '<p>Use this endpoint to <b>Create</b> a Service Block. A valid <b>service id</b> is required.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>.</p>\r\n<p>Service blocks can be set to specific time ranges or for the whole day. To block a whole day set startTime to 0 and endTime to 2400.</p>\r\n<p>Service blocks can be for a specific date range instance or set to repeat at a specified frequency. </p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M</b> for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the block repeats. For example, an interval of 2 for a weekly block means that the block will repeat every 2nd week beginning at the day specified. A daily block with an interval of 10 means the block will repeat every 10 days. The interval property applies to all repeat frequencies. <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY BLOCKS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY BLOCKS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b> is required and should be set to <b>“W”</b>.  You must specify the <b>weekdays</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>. For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the block date range.</p>\r\n<p>\r\n  <b>MONTHLY BLOCKS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly, <b>monthDay</b> is the day of the month you want blocked.  If monthDay=’15’ this means to block the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on. For <b>monthType M</b>, monthDay value contains 2 digits: day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”.</p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
      operationId: 'postSetupV1ServicesByIdBlock',
    },
  })
  .get('/setup/v1/services/:id/blocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ServicesByIdBlocksParams,
    query: SetupModel.getSetupV1ServicesByIdBlocksQuery,
    response: { 200: 'ServiceBlockListViewModel', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Services'],
      summary: 'List Service Blocks',
      description:
        '<p>Use this endpoint to return a list of <b>Service Blocks</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1ServicesByIdBlocks',
    },
  })
  .get('/setup/v1/services/:id/calendar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ServicesByIdCalendarParams,
    query: SetupModel.getSetupV1ServicesByIdCalendarQuery,
    response: { 200: 'ServiceCalendarViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Get Linked Calendar',
      description:
        '<p>Use this endpoint to <b>Get the Linked Calendar</b> for the service requested. A valid <b>service id</b> is required. A service can only be linked to one calendar in a location.</p>',
      operationId: 'getSetupV1ServicesByIdCalendar',
    },
  })
  .delete('/setup/v1/services/:id/deleteimage', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.deleteSetupV1ServicesByIdDeleteimageParams,
    response: { 200: 'ServiceViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Delete Service Image',
      description:
        '<p>Use this endpoint to permanently <b>Delete</b> a previously uploaded service image. A valid <b>service id</b> is required.</p>',
      operationId: 'deleteSetupV1ServicesByIdDeleteimage',
    },
  })
  .put('/setup/v1/services/:id/recover', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetupModel.putSetupV1ServicesByIdRecoverParams,
    response: { 200: 'ServiceViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Recover Service',
      description:
        '<p>Use this endpoint to <b>Recover</b> a deleted service object. A valid <b>service id</b> is required.</p>',
      operationId: 'putSetupV1ServicesByIdRecover',
    },
  })
  .get('/setup/v1/services/:id/resources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SetupModel.getSetupV1ServicesByIdResourcesParams,
    query: SetupModel.getSetupV1ServicesByIdResourcesQuery,
    response: { 200: 'ResourceListViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'List Resources for Service',
      description:
        '<p>Use this endpoint to return a list of <b>Resources</b> that provide the requested service. A valid <b>service id</b> is required. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
      operationId: 'getSetupV1ServicesByIdResources',
    },
  })
  .post('/setup/v1/services/:id/uploadimage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetupModel.postSetupV1ServicesByIdUploadimageParams,
    body: 'ServiceImageInputModel',
    response: { 200: 'ServiceViewModel' },
    detail: {
      tags: ['Services'],
      summary: 'Upload Service Image',
      description:
        '<p>Use this endpoint to <b>Upload</b> an image to the service. A valid <b>service id</b> is required. You must convert the image to a <b>base64 encoded string</b> and pass that string as input along with your <b>filename</b>.</p>',
      operationId: 'postSetupV1ServicesByIdUploadimage',
    },
  })
