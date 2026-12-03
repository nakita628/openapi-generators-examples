import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AppointmentRemindersInputModelSchema,
  AvailabilityInputModelSchema,
  BusinessUserInputModelSchema,
  BusinessUserUpdateModelSchema,
  CalendarBlockInputModelSchema,
  CalendarBlockUpdateModelSchema,
  CompanyDomainInputModelSchema,
  CompanyDomainUpdateModelSchema,
  CompanyInputModelSchema,
  CompanyUpdateModelSchema,
  EmailTemplateInputModelSchema,
  GoogleServiceAccountCredsSchema,
  LocationInputModelSchema,
  LocationUpdateModelSchema,
  LocationsInputModelSchema,
  MasterTemplateSettingsInputModelSchema,
  RegionInputModelSchema,
  RegionUpdateModelSchema,
  ResourceAllocationInputModelSchema,
  ResourceAllocationUpdateModelSchema,
  ResourceBlockInputModelSchema,
  ResourceBlockUpdateModelSchema,
  ResourceGroupInputModelSchema,
  ResourceGroupUpdateModelSchema,
  ResourceImageInputModelSchema,
  ResourceInputModelSchema,
  ResourceUpdateModelSchema,
  ResourcesInputModelSchema,
  ResourcesUpdateModelSchema,
  ScheduleInputModelSchema,
  ScheduleUpdateModelSchema,
  ServiceAllocationInputModelSchema,
  ServiceAllocationUpdateModelSchema,
  ServiceAllocationsInputModelSchema,
  ServiceBlockInputModelSchema,
  ServiceBlockUpdateModelSchema,
  ServiceCalendarInputModelSchema,
  ServiceGroupInputModelSchema,
  ServiceImageInputModelSchema,
  ServiceInputModelSchema,
  ServiceUpdateModelSchema,
} from '../components'

export const setupHandler = new Hono()
  .get(
    '/setup/v1/appointments',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        calendarId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        customerId: z.string().exactOptional(),
        serviceAllocationId: z.string().exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        status: z.string().exactOptional(),
        bookedBy: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/appointments/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/appointments/:id/reassign/resource/:resourceId',
    sValidator('param', z.object({ id: z.string(), resourceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/businessusers',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        role: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/businessusers', sValidator('json', BusinessUserInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/businessusers/permissions',
    sValidator(
      'query',
      z.object({
        role: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/businessusers/:email/companies',
    sValidator('param', z.object({ email: z.string() })),
    sValidator(
      'query',
      z.object({
        searchText: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/businessusers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/businessusers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', BusinessUserUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/businessusers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        deleted: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/calendars', sValidator('json', ScheduleInputModelSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/calendars/block/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CalendarBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/calendars/block/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/blocks/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/calendars/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/calendars/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ScheduleUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/calendars/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/setup/v1/calendars/:id/block',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CalendarBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/:id/blocks',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/calendars/:id/recover',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/:id/services',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/companies', (c) => { throw new Error('Not implemented') })
  .put('/setup/v1/companies', sValidator('json', CompanyUpdateModelSchema), (c) => { throw new Error('Not implemented') })
  .post('/setup/v1/companies', sValidator('json', CompanyInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/companies/domains', (c) => { throw new Error('Not implemented') })
  .post('/setup/v1/companies/domains', sValidator('json', CompanyDomainInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/companies/domains/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/companies/domains/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CompanyDomainUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/companies/domains/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/companies/email/templates', (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/companies/email/templates/master', (c) => { throw new Error('Not implemented') })
  .post(
    '/setup/v1/companies/email/templates/master',
    sValidator('json', MasterTemplateSettingsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/companies/email/templates/master', (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/companies/email/templates/:templateName',
    sValidator('param', z.object({ templateName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/companies/regions',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/companies/regions', sValidator('json', RegionInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/companies/regions/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/companies/regions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', RegionUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/companies/regions/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/companies/timezones/:date',
    sValidator('param', z.object({ date: z.iso.datetime({ offset: true }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/customers',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        deleted: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/customers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/customers/:id/privacy',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        friendlyId: z.string().exactOptional(),
        deleted: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/locations', sValidator('json', LocationInputModelSchema), (c) => { throw new Error('Not implemented') })
  .post('/setup/v1/locations/bulk', sValidator('json', LocationsInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/locations/services/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/services/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/locations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/locations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ removeRegion: z.stringbool().exactOptional() })),
    sValidator('json', LocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/locations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/locations/:id/appointmentreminders',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/appointmentreminders',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AppointmentRemindersInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/deleteallimages',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ uppercase: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/deleteimage',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/email/templates',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', EmailTemplateInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates/master',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/email/templates/master',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', MasterTemplateSettingsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/master',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates/:templateName',
    sValidator('param', z.object({ id: z.string(), templateName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/:templateName',
    sValidator('param', z.object({ id: z.string(), templateName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/google/service/account',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', GoogleServiceAccountCredsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/google/service/account',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/holidays/:holidayId/:closed',
    sValidator(
      'param',
      z.object({ id: z.string(), holidayId: z.string(), closed: z.stringbool() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/recover',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/services',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/services',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/services',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/settings/scope/:settingsScope',
    sValidator('param', z.object({ id: z.string(), settingsScope: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/uploadimage',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ResourceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resourcegroups',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        deleted: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/resourcegroups', sValidator('json', ResourceGroupInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/resourcegroups/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/resourcegroups/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ResourceGroupUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resourcegroups/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resourcegroups/:id/recover',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        resourceGroupId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        deleted: z.stringbool().exactOptional(),
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources',
    sValidator(
      'query',
      z.object({
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ResourceInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/allocations/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/allocations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ResourceAllocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/allocations/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/block/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ResourceBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/block/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/blocks/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/bulk',
    sValidator(
      'query',
      z.object({
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ResourcesUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/bulk',
    sValidator(
      'query',
      z.object({
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ResourcesInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/resources/timezones', (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/resources/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ResourceUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/resources/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/resources/:id/allocations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/allocations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ResourceAllocationInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/availability',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/availability',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AvailabilityInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/block',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ResourceBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/blocks',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/google/:googleEmailAddress',
    sValidator('param', z.object({ id: z.string(), googleEmailAddress: z.string() })),
    sValidator('query', z.object({ googleAuthReturnUrl: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/outlook/:outlookEmailAddress',
    sValidator('param', z.object({ id: z.string(), outlookEmailAddress: z.string() })),
    sValidator('query', z.object({ outlookAuthReturnUrl: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/:id/deleteimage',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/reassign/appointments/:resourceId',
    sValidator('param', z.object({ id: z.string(), resourceId: z.string() })),
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        calendarId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/recover',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/services',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/services',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/:id/services',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/uploadimage',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ResourceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/servicegroups',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/servicegroups', sValidator('json', ServiceGroupInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/servicegroups/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/servicegroups/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ServiceGroupInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/servicegroups/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/servicegroups/:id/recover',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        serviceGroupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/services', sValidator('json', ServiceInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/services/allocations/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/allocations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ServiceAllocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/allocations/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/block/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ServiceBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/block/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/blocks/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/calendar',
    sValidator('json', ServiceCalendarInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/calendar/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ServiceUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/services/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/services/:id/allocations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/allocations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ServiceAllocationInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/allocations/bulk',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ServiceAllocationsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/availability',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id/availability',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AvailabilityInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/block',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ServiceBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/blocks',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/calendar',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ locationId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/:id/deleteimage',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id/recover',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/resources',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/uploadimage',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ServiceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
