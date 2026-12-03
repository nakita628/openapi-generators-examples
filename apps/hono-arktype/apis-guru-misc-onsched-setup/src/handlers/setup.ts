import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/appointments/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/appointments/:id/reassign/resource/:resourceId',
    sValidator('param', type({ id: 'string', resourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/businessusers',
    sValidator(
      'query',
      type({
        'locationId?': 'string',
        'email?': 'string',
        'role?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/businessusers', sValidator('json', BusinessUserInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/businessusers/permissions',
    sValidator(
      'query',
      type({
        'role?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/businessusers/:email/companies',
    sValidator('param', type({ email: 'string' })),
    sValidator(
      'query',
      type({
        'searchText?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/businessusers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/businessusers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BusinessUserUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/businessusers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/calendars',
    sValidator(
      'query',
      type({
        'locationId?': 'string',
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/calendars', sValidator('json', ScheduleInputModelSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/calendars/block/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CalendarBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/calendars/block/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/calendars/blocks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/calendars/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/calendars/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ScheduleUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/calendars/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/setup/v1/calendars/:id/block',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CalendarBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/:id/blocks',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/setup/v1/calendars/:id/recover', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/calendars/:id/services',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/companies', (c) => { throw new Error('Not implemented') })
  .put('/setup/v1/companies', sValidator('json', CompanyUpdateModelSchema), (c) => { throw new Error('Not implemented') })
  .post('/setup/v1/companies', sValidator('json', CompanyInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/companies/domains', (c) => { throw new Error('Not implemented') })
  .post('/setup/v1/companies/domains', sValidator('json', CompanyDomainInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/companies/domains/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/companies/domains/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CompanyDomainUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/companies/domains/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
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
    sValidator('param', type({ templateName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/companies/regions',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/companies/regions', sValidator('json', RegionInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/companies/regions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/companies/regions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', RegionUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/companies/regions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/companies/timezones/:date',
    sValidator(
      'param',
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/customers',
    sValidator(
      'query',
      type({
        'locationId?': 'string',
        'groupId?': 'string',
        'email?': 'string',
        'lastname?': 'string',
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/customers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/customers/:id/privacy', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/locations',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'serviceId?': 'string',
        'friendlyId?': 'string',
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/locations', sValidator('json', LocationInputModelSchema), (c) => { throw new Error('Not implemented') })
  .post('/setup/v1/locations/bulk', sValidator('json', LocationsInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/locations/services/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/setup/v1/locations/services/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/locations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/locations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'removeRegion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/locations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/locations/:id/appointmentreminders',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/appointmentreminders',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppointmentRemindersInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/deleteallimages',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'uppercase?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/deleteimage',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/email/templates',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', EmailTemplateInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates/master',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/email/templates/master',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', MasterTemplateSettingsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/master',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates/:templateName',
    sValidator('param', type({ id: 'string', templateName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/:templateName',
    sValidator('param', type({ id: 'string', templateName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/google/service/account',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', GoogleServiceAccountCredsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/google/service/account',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/holidays/:holidayId/:closed',
    sValidator(
      'param',
      type({
        id: 'string',
        holidayId: 'string',
        closed: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/setup/v1/locations/:id/recover', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/locations/:id/services',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/services',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/services',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/settings/scope/:settingsScope',
    sValidator('param', type({ id: 'string', settingsScope: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/uploadimage',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ResourceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resourcegroups',
    sValidator(
      'query',
      type({
        'locationId?': 'string',
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/resourcegroups', sValidator('json', ResourceGroupInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/resourcegroups/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/resourcegroups/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ResourceGroupUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/resourcegroups/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/resourcegroups/:id/recover',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources',
    sValidator(
      'query',
      type({
        'locationId?': 'string',
        'resourceGroupId?': 'string',
        'email?': 'string',
        'name?': 'string',
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'googleAuthReturnUrl?': 'string',
        'outlookAuthReturnUrl?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources',
    sValidator(
      'query',
      type({ 'googleAuthReturnUrl?': 'string', 'outlookAuthReturnUrl?': 'string' }),
    ),
    sValidator('json', ResourceInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/allocations/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/allocations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ResourceAllocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/allocations/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/block/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ResourceBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/resources/block/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/resources/blocks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/resources/bulk',
    sValidator(
      'query',
      type({ 'googleAuthReturnUrl?': 'string', 'outlookAuthReturnUrl?': 'string' }),
    ),
    sValidator('json', ResourcesUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/bulk',
    sValidator(
      'query',
      type({ 'googleAuthReturnUrl?': 'string', 'outlookAuthReturnUrl?': 'string' }),
    ),
    sValidator('json', ResourcesInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/resources/timezones', (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/resources/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({ 'googleAuthReturnUrl?': 'string', 'outlookAuthReturnUrl?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({ 'googleAuthReturnUrl?': 'string', 'outlookAuthReturnUrl?': 'string' }),
    ),
    sValidator('json', ResourceUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/resources/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/resources/:id/allocations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/allocations',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ResourceAllocationInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/availability',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/availability',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AvailabilityInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/block',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ResourceBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/blocks',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/google/:googleEmailAddress',
    sValidator('param', type({ id: 'string', googleEmailAddress: 'string' })),
    sValidator('query', type({ 'googleAuthReturnUrl?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/outlook/:outlookEmailAddress',
    sValidator('param', type({ id: 'string', outlookEmailAddress: 'string' })),
    sValidator('query', type({ 'outlookAuthReturnUrl?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/:id/deleteimage',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/reassign/appointments/:resourceId',
    sValidator('param', type({ id: 'string', resourceId: 'string' })),
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'calendarId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/recover',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({ 'googleAuthReturnUrl?': 'string', 'outlookAuthReturnUrl?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/services',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/services',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/:id/services',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/uploadimage',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ResourceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/servicegroups',
    sValidator(
      'query',
      type({
        'locationId?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/servicegroups', sValidator('json', ServiceGroupInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/servicegroups/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/servicegroups/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('json', ServiceGroupInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/servicegroups/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/servicegroups/:id/recover',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services',
    sValidator(
      'query',
      type({
        'locationId?': 'string',
        'serviceGroupId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/services', sValidator('json', ServiceInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/services/allocations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/services/allocations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ServiceAllocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/allocations/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/block/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ServiceBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/services/block/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/services/blocks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/setup/v1/services/calendar',
    sValidator('json', ServiceCalendarInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/services/calendar/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/services/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ServiceUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/services/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/services/:id/allocations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'locationId?': 'string',
        'resourceId?': 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/allocations',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ServiceAllocationInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/allocations/bulk',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ServiceAllocationsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/availability',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id/availability',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AvailabilityInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/block',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ServiceBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/blocks',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/calendar',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locationId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/:id/deleteimage',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/setup/v1/services/:id/recover', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/services/:id/resources',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'googleAuthReturnUrl?': 'string',
        'outlookAuthReturnUrl?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/uploadimage',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ServiceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
