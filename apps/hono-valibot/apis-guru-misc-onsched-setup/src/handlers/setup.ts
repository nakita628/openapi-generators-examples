import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          locationId: v.string(),
          email: v.string(),
          lastname: v.string(),
          serviceId: v.string(),
          calendarId: v.string(),
          resourceId: v.string(),
          customerId: v.string(),
          serviceAllocationId: v.string(),
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          status: v.string(),
          bookedBy: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/appointments/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/appointments/:id/reassign/resource/:resourceId',
    sValidator('param', v.object({ id: v.string(), resourceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/businessusers',
    sValidator(
      'query',
      v.partial(
        v.object({
          locationId: v.string(),
          email: v.string(),
          role: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/businessusers', sValidator('json', BusinessUserInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/businessusers/permissions',
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/businessusers/:email/companies',
    sValidator('param', v.object({ email: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          searchText: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/businessusers/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/businessusers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BusinessUserUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/businessusers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars',
    sValidator(
      'query',
      v.partial(
        v.object({
          locationId: v.string(),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/calendars', sValidator('json', ScheduleInputModelSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/calendars/block/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CalendarBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/calendars/block/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/blocks/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/calendars/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/calendars/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ScheduleUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/calendars/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/setup/v1/calendars/:id/block',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CalendarBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/:id/blocks',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/calendars/:id/recover',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/companies/domains/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CompanyDomainUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/companies/domains/:id',
    sValidator('param', v.object({ id: v.string() })),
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
    sValidator('param', v.object({ templateName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/companies/regions',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/companies/regions', sValidator('json', RegionInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/companies/regions/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/companies/regions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', RegionUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/companies/regions/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/companies/timezones/:date',
    sValidator(
      'param',
      v.object({
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/customers',
    sValidator(
      'query',
      v.partial(
        v.object({
          locationId: v.string(),
          groupId: v.string(),
          email: v.string(),
          lastname: v.string(),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/customers/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/customers/:id/privacy',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          serviceId: v.string(),
          friendlyId: v.string(),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/locations', sValidator('json', LocationInputModelSchema), (c) => { throw new Error('Not implemented') })
  .post('/setup/v1/locations/bulk', sValidator('json', LocationsInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/locations/services/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/services/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/locations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/locations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          removeRegion: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', LocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/locations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/locations/:id/appointmentreminders',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/appointmentreminders',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppointmentRemindersInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/deleteallimages',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          uppercase: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/deleteimage',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/email/templates',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', EmailTemplateInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates/master',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/email/templates/master',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', MasterTemplateSettingsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/master',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates/:templateName',
    sValidator('param', v.object({ id: v.string(), templateName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/:templateName',
    sValidator('param', v.object({ id: v.string(), templateName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/google/service/account',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', GoogleServiceAccountCredsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/google/service/account',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/holidays/:holidayId/:closed',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        holidayId: v.string(),
        closed: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/recover',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/settings/scope/:settingsScope',
    sValidator('param', v.object({ id: v.string(), settingsScope: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/uploadimage',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ResourceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resourcegroups',
    sValidator(
      'query',
      v.partial(
        v.object({
          locationId: v.string(),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/resourcegroups', sValidator('json', ResourceGroupInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/resourcegroups/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/resourcegroups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ResourceGroupUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resourcegroups/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resourcegroups/:id/recover',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources',
    sValidator(
      'query',
      v.partial(
        v.object({
          locationId: v.string(),
          resourceGroupId: v.string(),
          email: v.string(),
          name: v.string(),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          googleAuthReturnUrl: v.string(),
          outlookAuthReturnUrl: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources',
    sValidator(
      'query',
      v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
    ),
    sValidator('json', ResourceInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/allocations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/allocations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ResourceAllocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/allocations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/block/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ResourceBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/block/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/blocks/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/bulk',
    sValidator(
      'query',
      v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
    ),
    sValidator('json', ResourcesUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/bulk',
    sValidator(
      'query',
      v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
    ),
    sValidator('json', ResourcesInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/resources/timezones', (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/resources/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
    ),
    sValidator('json', ResourceUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/resources/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/resources/:id/allocations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/allocations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ResourceAllocationInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/availability',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/availability',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AvailabilityInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/block',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ResourceBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/blocks',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/google/:googleEmailAddress',
    sValidator('param', v.object({ id: v.string(), googleEmailAddress: v.string() })),
    sValidator('query', v.partial(v.object({ googleAuthReturnUrl: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/outlook/:outlookEmailAddress',
    sValidator('param', v.object({ id: v.string(), outlookEmailAddress: v.string() })),
    sValidator('query', v.partial(v.object({ outlookAuthReturnUrl: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/:id/deleteimage',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/reassign/appointments/:resourceId',
    sValidator('param', v.object({ id: v.string(), resourceId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          calendarId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/recover',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ googleAuthReturnUrl: v.string(), outlookAuthReturnUrl: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/uploadimage',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ResourceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/servicegroups',
    sValidator(
      'query',
      v.partial(
        v.object({
          locationId: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/servicegroups', sValidator('json', ServiceGroupInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/servicegroups/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/servicegroups/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/servicegroups/:id/recover',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services',
    sValidator(
      'query',
      v.partial(
        v.object({
          locationId: v.string(),
          serviceGroupId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/services', sValidator('json', ServiceInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/services/allocations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/allocations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ServiceAllocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/allocations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/block/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ServiceBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/block/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/blocks/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/calendar',
    sValidator('json', ServiceCalendarInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/calendar/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ServiceUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/services/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/services/:id/allocations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locationId: v.string(),
          resourceId: v.string(),
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/allocations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ServiceAllocationInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/allocations/bulk',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ServiceAllocationsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/availability',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id/availability',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AvailabilityInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/block',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ServiceBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/blocks',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/calendar',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ locationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/:id/deleteimage',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id/recover',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/resources',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          googleAuthReturnUrl: v.string(),
          outlookAuthReturnUrl: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/uploadimage',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ServiceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
