import { Hono } from 'hono'
import {
  getSetupV1AppointmentsHandler,
  getSetupV1AppointmentsIdHandler,
  putSetupV1AppointmentsIdReassignResourceResourceIdHandler,
  getSetupV1BusinessusersHandler,
  postSetupV1BusinessusersHandler,
  getSetupV1BusinessusersPermissionsHandler,
  getSetupV1BusinessusersEmailCompaniesHandler,
  getSetupV1BusinessusersIdHandler,
  putSetupV1BusinessusersIdHandler,
  deleteSetupV1BusinessusersIdHandler,
  getSetupV1CalendarsHandler,
  postSetupV1CalendarsHandler,
  putSetupV1CalendarsBlockIdHandler,
  deleteSetupV1CalendarsBlockIdHandler,
  getSetupV1CalendarsBlocksIdHandler,
  getSetupV1CalendarsIdHandler,
  putSetupV1CalendarsIdHandler,
  deleteSetupV1CalendarsIdHandler,
  postSetupV1CalendarsIdBlockHandler,
  getSetupV1CalendarsIdBlocksHandler,
  putSetupV1CalendarsIdRecoverHandler,
  getSetupV1CalendarsIdServicesHandler,
  getSetupV1CompaniesHandler,
  putSetupV1CompaniesHandler,
  postSetupV1CompaniesHandler,
  getSetupV1CompaniesDomainsHandler,
  postSetupV1CompaniesDomainsHandler,
  getSetupV1CompaniesDomainsIdHandler,
  putSetupV1CompaniesDomainsIdHandler,
  deleteSetupV1CompaniesDomainsIdHandler,
  getSetupV1CompaniesEmailTemplatesHandler,
  getSetupV1CompaniesEmailTemplatesMasterHandler,
  postSetupV1CompaniesEmailTemplatesMasterHandler,
  deleteSetupV1CompaniesEmailTemplatesMasterHandler,
  getSetupV1CompaniesEmailTemplatesTemplateNameHandler,
  getSetupV1CompaniesRegionsHandler,
  postSetupV1CompaniesRegionsHandler,
  getSetupV1CompaniesRegionsIdHandler,
  putSetupV1CompaniesRegionsIdHandler,
  deleteSetupV1CompaniesRegionsIdHandler,
  getSetupV1CompaniesTimezonesDateHandler,
  getSetupV1CustomersHandler,
  getSetupV1CustomersIdHandler,
  getSetupV1CustomersIdPrivacyHandler,
  getSetupV1LocationsHandler,
  postSetupV1LocationsHandler,
  postSetupV1LocationsBulkHandler,
  getSetupV1LocationsServicesIdHandler,
  deleteSetupV1LocationsServicesIdHandler,
  getSetupV1LocationsIdHandler,
  putSetupV1LocationsIdHandler,
  deleteSetupV1LocationsIdHandler,
  getSetupV1LocationsIdAppointmentremindersHandler,
  putSetupV1LocationsIdAppointmentremindersHandler,
  deleteSetupV1LocationsIdDeleteallimagesHandler,
  deleteSetupV1LocationsIdDeleteimageHandler,
  getSetupV1LocationsIdEmailTemplatesHandler,
  postSetupV1LocationsIdEmailTemplatesHandler,
  getSetupV1LocationsIdEmailTemplatesMasterHandler,
  postSetupV1LocationsIdEmailTemplatesMasterHandler,
  deleteSetupV1LocationsIdEmailTemplatesMasterHandler,
  getSetupV1LocationsIdEmailTemplatesTemplateNameHandler,
  deleteSetupV1LocationsIdEmailTemplatesTemplateNameHandler,
  postSetupV1LocationsIdGoogleServiceAccountHandler,
  deleteSetupV1LocationsIdGoogleServiceAccountHandler,
  putSetupV1LocationsIdHolidaysHolidayIdClosedHandler,
  putSetupV1LocationsIdRecoverHandler,
  getSetupV1LocationsIdServicesHandler,
  postSetupV1LocationsIdServicesHandler,
  deleteSetupV1LocationsIdServicesHandler,
  putSetupV1LocationsIdSettingsScopeSettingsScopeHandler,
  postSetupV1LocationsIdUploadimageHandler,
  getSetupV1ResourcegroupsHandler,
  postSetupV1ResourcegroupsHandler,
  getSetupV1ResourcegroupsIdHandler,
  putSetupV1ResourcegroupsIdHandler,
  deleteSetupV1ResourcegroupsIdHandler,
  putSetupV1ResourcegroupsIdRecoverHandler,
  getSetupV1ResourcesHandler,
  postSetupV1ResourcesHandler,
  getSetupV1ResourcesAllocationsIdHandler,
  putSetupV1ResourcesAllocationsIdHandler,
  deleteSetupV1ResourcesAllocationsIdHandler,
  putSetupV1ResourcesBlockIdHandler,
  deleteSetupV1ResourcesBlockIdHandler,
  getSetupV1ResourcesBlocksIdHandler,
  putSetupV1ResourcesBulkHandler,
  postSetupV1ResourcesBulkHandler,
  getSetupV1ResourcesTimezonesHandler,
  getSetupV1ResourcesIdHandler,
  putSetupV1ResourcesIdHandler,
  deleteSetupV1ResourcesIdHandler,
  getSetupV1ResourcesIdAllocationsHandler,
  postSetupV1ResourcesIdAllocationsHandler,
  getSetupV1ResourcesIdAvailabilityHandler,
  putSetupV1ResourcesIdAvailabilityHandler,
  postSetupV1ResourcesIdBlockHandler,
  getSetupV1ResourcesIdBlocksHandler,
  getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressHandler,
  getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressHandler,
  deleteSetupV1ResourcesIdDeleteimageHandler,
  putSetupV1ResourcesIdReassignAppointmentsResourceIdHandler,
  putSetupV1ResourcesIdRecoverHandler,
  putSetupV1ResourcesIdServicesHandler,
  postSetupV1ResourcesIdServicesHandler,
  deleteSetupV1ResourcesIdServicesHandler,
  postSetupV1ResourcesIdUploadimageHandler,
  getSetupV1ServicegroupsHandler,
  postSetupV1ServicegroupsHandler,
  getSetupV1ServicegroupsIdHandler,
  putSetupV1ServicegroupsIdHandler,
  deleteSetupV1ServicegroupsIdHandler,
  putSetupV1ServicegroupsIdRecoverHandler,
  getSetupV1ServicesHandler,
  postSetupV1ServicesHandler,
  getSetupV1ServicesAllocationsIdHandler,
  putSetupV1ServicesAllocationsIdHandler,
  deleteSetupV1ServicesAllocationsIdHandler,
  putSetupV1ServicesBlockIdHandler,
  deleteSetupV1ServicesBlockIdHandler,
  getSetupV1ServicesBlocksIdHandler,
  postSetupV1ServicesCalendarHandler,
  deleteSetupV1ServicesCalendarIdHandler,
  getSetupV1ServicesIdHandler,
  putSetupV1ServicesIdHandler,
  deleteSetupV1ServicesIdHandler,
  getSetupV1ServicesIdAllocationsHandler,
  postSetupV1ServicesIdAllocationsHandler,
  postSetupV1ServicesIdAllocationsBulkHandler,
  getSetupV1ServicesIdAvailabilityHandler,
  putSetupV1ServicesIdAvailabilityHandler,
  postSetupV1ServicesIdBlockHandler,
  getSetupV1ServicesIdBlocksHandler,
  getSetupV1ServicesIdCalendarHandler,
  deleteSetupV1ServicesIdDeleteimageHandler,
  putSetupV1ServicesIdRecoverHandler,
  getSetupV1ServicesIdResourcesHandler,
  postSetupV1ServicesIdUploadimageHandler,
} from '../routes'

export const setupHandler = new Hono()
  .get(
    '/setup/v1/appointments',
    getSetupV1AppointmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/appointments/:id',
    getSetupV1AppointmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/appointments/:id/reassign/resource/:resourceId',
    putSetupV1AppointmentsIdReassignResourceResourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/businessusers',
    getSetupV1BusinessusersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/businessusers',
    postSetupV1BusinessusersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/businessusers/permissions',
    getSetupV1BusinessusersPermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/businessusers/:email/companies',
    getSetupV1BusinessusersEmailCompaniesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/businessusers/:id',
    getSetupV1BusinessusersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/businessusers/:id',
    putSetupV1BusinessusersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/businessusers/:id',
    deleteSetupV1BusinessusersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/calendars',
    getSetupV1CalendarsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/calendars',
    postSetupV1CalendarsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/calendars/block/:id',
    putSetupV1CalendarsBlockIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/calendars/block/:id',
    deleteSetupV1CalendarsBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/calendars/blocks/:id',
    getSetupV1CalendarsBlocksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/calendars/:id',
    getSetupV1CalendarsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/calendars/:id',
    putSetupV1CalendarsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/calendars/:id',
    deleteSetupV1CalendarsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/calendars/:id/block',
    postSetupV1CalendarsIdBlockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/calendars/:id/blocks',
    getSetupV1CalendarsIdBlocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/calendars/:id/recover',
    putSetupV1CalendarsIdRecoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/calendars/:id/services',
    getSetupV1CalendarsIdServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/companies',
    getSetupV1CompaniesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/companies',
    putSetupV1CompaniesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/companies',
    postSetupV1CompaniesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/companies/domains',
    getSetupV1CompaniesDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/companies/domains',
    postSetupV1CompaniesDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/companies/domains/:id',
    getSetupV1CompaniesDomainsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/companies/domains/:id',
    putSetupV1CompaniesDomainsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/companies/domains/:id',
    deleteSetupV1CompaniesDomainsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/companies/email/templates',
    getSetupV1CompaniesEmailTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/companies/email/templates/master',
    getSetupV1CompaniesEmailTemplatesMasterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/companies/email/templates/master',
    postSetupV1CompaniesEmailTemplatesMasterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/companies/email/templates/master',
    deleteSetupV1CompaniesEmailTemplatesMasterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/companies/email/templates/:templateName',
    getSetupV1CompaniesEmailTemplatesTemplateNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/companies/regions',
    getSetupV1CompaniesRegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/companies/regions',
    postSetupV1CompaniesRegionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/companies/regions/:id',
    getSetupV1CompaniesRegionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/companies/regions/:id',
    putSetupV1CompaniesRegionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/companies/regions/:id',
    deleteSetupV1CompaniesRegionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/companies/timezones/:date',
    getSetupV1CompaniesTimezonesDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/customers',
    getSetupV1CustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/customers/:id',
    getSetupV1CustomersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/customers/:id/privacy',
    getSetupV1CustomersIdPrivacyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/locations',
    getSetupV1LocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/locations',
    postSetupV1LocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/locations/bulk',
    postSetupV1LocationsBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/locations/services/:id',
    getSetupV1LocationsServicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/locations/services/:id',
    deleteSetupV1LocationsServicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/locations/:id',
    getSetupV1LocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/locations/:id',
    putSetupV1LocationsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/locations/:id',
    deleteSetupV1LocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/locations/:id/appointmentreminders',
    getSetupV1LocationsIdAppointmentremindersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/locations/:id/appointmentreminders',
    putSetupV1LocationsIdAppointmentremindersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/locations/:id/deleteallimages',
    deleteSetupV1LocationsIdDeleteallimagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/locations/:id/deleteimage',
    deleteSetupV1LocationsIdDeleteimageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/locations/:id/email/templates',
    getSetupV1LocationsIdEmailTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/locations/:id/email/templates',
    postSetupV1LocationsIdEmailTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/locations/:id/email/templates/master',
    getSetupV1LocationsIdEmailTemplatesMasterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/locations/:id/email/templates/master',
    postSetupV1LocationsIdEmailTemplatesMasterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/master',
    deleteSetupV1LocationsIdEmailTemplatesMasterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/locations/:id/email/templates/:templateName',
    getSetupV1LocationsIdEmailTemplatesTemplateNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/:templateName',
    deleteSetupV1LocationsIdEmailTemplatesTemplateNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/locations/:id/google/service/account',
    postSetupV1LocationsIdGoogleServiceAccountHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/locations/:id/google/service/account',
    deleteSetupV1LocationsIdGoogleServiceAccountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/locations/:id/holidays/:holidayId/:closed',
    putSetupV1LocationsIdHolidaysHolidayIdClosedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/locations/:id/recover',
    putSetupV1LocationsIdRecoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/locations/:id/services',
    getSetupV1LocationsIdServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/locations/:id/services',
    postSetupV1LocationsIdServicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/locations/:id/services',
    deleteSetupV1LocationsIdServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/locations/:id/settings/scope/:settingsScope',
    putSetupV1LocationsIdSettingsScopeSettingsScopeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/locations/:id/uploadimage',
    postSetupV1LocationsIdUploadimageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resourcegroups',
    getSetupV1ResourcegroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/resourcegroups',
    postSetupV1ResourcegroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resourcegroups/:id',
    getSetupV1ResourcegroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resourcegroups/:id',
    putSetupV1ResourcegroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/resourcegroups/:id',
    deleteSetupV1ResourcegroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resourcegroups/:id/recover',
    putSetupV1ResourcegroupsIdRecoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resources',
    getSetupV1ResourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/resources',
    postSetupV1ResourcesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resources/allocations/:id',
    getSetupV1ResourcesAllocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resources/allocations/:id',
    putSetupV1ResourcesAllocationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/resources/allocations/:id',
    deleteSetupV1ResourcesAllocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resources/block/:id',
    putSetupV1ResourcesBlockIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/resources/block/:id',
    deleteSetupV1ResourcesBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resources/blocks/:id',
    getSetupV1ResourcesBlocksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resources/bulk',
    putSetupV1ResourcesBulkHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/resources/bulk',
    postSetupV1ResourcesBulkHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resources/timezones',
    getSetupV1ResourcesTimezonesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resources/:id',
    getSetupV1ResourcesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resources/:id',
    putSetupV1ResourcesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/resources/:id',
    deleteSetupV1ResourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resources/:id/allocations',
    getSetupV1ResourcesIdAllocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/resources/:id/allocations',
    postSetupV1ResourcesIdAllocationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resources/:id/availability',
    getSetupV1ResourcesIdAvailabilityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resources/:id/availability',
    putSetupV1ResourcesIdAvailabilityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/resources/:id/block',
    postSetupV1ResourcesIdBlockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resources/:id/blocks',
    getSetupV1ResourcesIdBlocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/google/:googleEmailAddress',
    getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/outlook/:outlookEmailAddress',
    getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/setup/v1/resources/:id/deleteimage',
    deleteSetupV1ResourcesIdDeleteimageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resources/:id/reassign/appointments/:resourceId',
    putSetupV1ResourcesIdReassignAppointmentsResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resources/:id/recover',
    putSetupV1ResourcesIdRecoverHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/resources/:id/services',
    putSetupV1ResourcesIdServicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/resources/:id/services',
    postSetupV1ResourcesIdServicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/resources/:id/services',
    deleteSetupV1ResourcesIdServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/resources/:id/uploadimage',
    postSetupV1ResourcesIdUploadimageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/servicegroups',
    getSetupV1ServicegroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/servicegroups',
    postSetupV1ServicegroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/servicegroups/:id',
    getSetupV1ServicegroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/servicegroups/:id',
    putSetupV1ServicegroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/servicegroups/:id',
    deleteSetupV1ServicegroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/servicegroups/:id/recover',
    putSetupV1ServicegroupsIdRecoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/services',
    getSetupV1ServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/services',
    postSetupV1ServicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/services/allocations/:id',
    getSetupV1ServicesAllocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/services/allocations/:id',
    putSetupV1ServicesAllocationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/services/allocations/:id',
    deleteSetupV1ServicesAllocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/services/block/:id',
    putSetupV1ServicesBlockIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/services/block/:id',
    deleteSetupV1ServicesBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/services/blocks/:id',
    getSetupV1ServicesBlocksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/services/calendar',
    postSetupV1ServicesCalendarHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/services/calendar/:id',
    deleteSetupV1ServicesCalendarIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/services/:id',
    getSetupV1ServicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/services/:id',
    putSetupV1ServicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/services/:id',
    deleteSetupV1ServicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/services/:id/allocations',
    getSetupV1ServicesIdAllocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/services/:id/allocations',
    postSetupV1ServicesIdAllocationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/services/:id/allocations/bulk',
    postSetupV1ServicesIdAllocationsBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/services/:id/availability',
    getSetupV1ServicesIdAvailabilityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/services/:id/availability',
    putSetupV1ServicesIdAvailabilityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/services/:id/block',
    postSetupV1ServicesIdBlockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/services/:id/blocks',
    getSetupV1ServicesIdBlocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/services/:id/calendar',
    getSetupV1ServicesIdCalendarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/setup/v1/services/:id/deleteimage',
    deleteSetupV1ServicesIdDeleteimageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/setup/v1/services/:id/recover',
    putSetupV1ServicesIdRecoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/setup/v1/services/:id/resources',
    getSetupV1ServicesIdResourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/v1/services/:id/uploadimage',
    postSetupV1ServicesIdUploadimageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
