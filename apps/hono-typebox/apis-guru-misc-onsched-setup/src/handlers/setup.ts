import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        locationId: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        lastname: Type.Optional(Type.String()),
        serviceId: Type.Optional(Type.String()),
        calendarId: Type.Optional(Type.String()),
        resourceId: Type.Optional(Type.String()),
        customerId: Type.Optional(Type.String()),
        serviceAllocationId: Type.Optional(Type.String()),
        startDate: Type.Optional(Type.String({ format: 'date-time' })),
        endDate: Type.Optional(Type.String({ format: 'date-time' })),
        status: Type.Optional(Type.String()),
        bookedBy: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/appointments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/appointments/:id/reassign/resource/:resourceId',
    tbValidator('param', Type.Object({ id: Type.String(), resourceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/businessusers',
    tbValidator(
      'query',
      Type.Object({
        locationId: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/businessusers', tbValidator('json', BusinessUserInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/businessusers/permissions',
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/businessusers/:email/companies',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        searchText: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/businessusers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/businessusers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BusinessUserUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/businessusers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars',
    tbValidator(
      'query',
      Type.Object({
        locationId: Type.Optional(Type.String()),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/calendars', tbValidator('json', ScheduleInputModelSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/setup/v1/calendars/block/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CalendarBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/calendars/block/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/blocks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/calendars/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ScheduleUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/calendars/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/calendars/:id/block',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CalendarBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/:id/blocks',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/calendars/:id/recover',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/calendars/:id/services',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/companies', (c) => { throw new Error('Not implemented') })
  .put('/setup/v1/companies', tbValidator('json', CompanyUpdateModelSchema), (c) => { throw new Error('Not implemented') })
  .post('/setup/v1/companies', tbValidator('json', CompanyInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/companies/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/setup/v1/companies/domains',
    tbValidator('json', CompanyDomainInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/companies/domains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/companies/domains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CompanyDomainUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/companies/domains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/companies/email/templates', (c) => { throw new Error('Not implemented') })
  .get('/setup/v1/companies/email/templates/master', (c) => { throw new Error('Not implemented') })
  .post(
    '/setup/v1/companies/email/templates/master',
    tbValidator('json', MasterTemplateSettingsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/setup/v1/companies/email/templates/master', (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/companies/email/templates/:templateName',
    tbValidator('param', Type.Object({ templateName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/companies/regions',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/companies/regions', tbValidator('json', RegionInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/companies/regions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/companies/regions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', RegionUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/companies/regions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/companies/timezones/:date',
    tbValidator('param', Type.Object({ date: Type.String({ format: 'date-time' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/customers',
    tbValidator(
      'query',
      Type.Object({
        locationId: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        lastname: Type.Optional(Type.String()),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/customers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/customers/:id/privacy',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        serviceId: Type.Optional(Type.String()),
        friendlyId: Type.Optional(Type.String()),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/locations', tbValidator('json', LocationInputModelSchema), (c) => { throw new Error('Not implemented') })
  .post('/setup/v1/locations/bulk', tbValidator('json', LocationsInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/locations/services/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/services/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        removeRegion: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', LocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/appointmentreminders',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/appointmentreminders',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppointmentRemindersInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/deleteallimages',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        uppercase: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/deleteimage',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/email/templates',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', EmailTemplateInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates/master',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/email/templates/master',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', MasterTemplateSettingsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/master',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/email/templates/:templateName',
    tbValidator('param', Type.Object({ id: Type.String(), templateName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/email/templates/:templateName',
    tbValidator('param', Type.Object({ id: Type.String(), templateName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/google/service/account',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', GoogleServiceAccountCredsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/google/service/account',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/holidays/:holidayId/:closed',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        holidayId: Type.String(),
        closed: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/recover',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/locations/:id/services',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/services',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/locations/:id/services',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/locations/:id/settings/scope/:settingsScope',
    tbValidator('param', Type.Object({ id: Type.String(), settingsScope: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/locations/:id/uploadimage',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ResourceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resourcegroups',
    tbValidator(
      'query',
      Type.Object({
        locationId: Type.Optional(Type.String()),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/resourcegroups', tbValidator('json', ResourceGroupInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/resourcegroups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resourcegroups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ResourceGroupUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resourcegroups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resourcegroups/:id/recover',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources',
    tbValidator(
      'query',
      Type.Object({
        locationId: Type.Optional(Type.String()),
        resourceGroupId: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        googleAuthReturnUrl: Type.Optional(Type.String()),
        outlookAuthReturnUrl: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources',
    tbValidator(
      'query',
      Type.Object({
        googleAuthReturnUrl: Type.Optional(Type.String()),
        outlookAuthReturnUrl: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ResourceInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/allocations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/allocations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ResourceAllocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/allocations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/block/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ResourceBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/block/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/blocks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/bulk',
    tbValidator(
      'query',
      Type.Object({
        googleAuthReturnUrl: Type.Optional(Type.String()),
        outlookAuthReturnUrl: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ResourcesUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/bulk',
    tbValidator(
      'query',
      Type.Object({
        googleAuthReturnUrl: Type.Optional(Type.String()),
        outlookAuthReturnUrl: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ResourcesInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/setup/v1/resources/timezones', (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/resources/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        googleAuthReturnUrl: Type.Optional(Type.String()),
        outlookAuthReturnUrl: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        googleAuthReturnUrl: Type.Optional(Type.String()),
        outlookAuthReturnUrl: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ResourceUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/allocations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ format: 'date-time' })),
        endDate: Type.Optional(Type.String({ format: 'date-time' })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/allocations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ResourceAllocationInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/availability',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/availability',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AvailabilityInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/block',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ResourceBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/blocks',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ format: 'date-time' })),
        endDate: Type.Optional(Type.String({ format: 'date-time' })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/google/:googleEmailAddress',
    tbValidator('param', Type.Object({ id: Type.String(), googleEmailAddress: Type.String() })),
    tbValidator('query', Type.Object({ googleAuthReturnUrl: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/resources/:id/calendar/auth/outlook/:outlookEmailAddress',
    tbValidator('param', Type.Object({ id: Type.String(), outlookEmailAddress: Type.String() })),
    tbValidator('query', Type.Object({ outlookAuthReturnUrl: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/:id/deleteimage',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/reassign/appointments/:resourceId',
    tbValidator('param', Type.Object({ id: Type.String(), resourceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ format: 'date-time' })),
        endDate: Type.Optional(Type.String({ format: 'date-time' })),
        calendarId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/recover',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        googleAuthReturnUrl: Type.Optional(Type.String()),
        outlookAuthReturnUrl: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/resources/:id/services',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/services',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/resources/:id/services',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/resources/:id/uploadimage',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ResourceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/servicegroups',
    tbValidator(
      'query',
      Type.Object({
        locationId: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/servicegroups', tbValidator('json', ServiceGroupInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/servicegroups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/servicegroups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ServiceGroupInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/servicegroups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/servicegroups/:id/recover',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services',
    tbValidator(
      'query',
      Type.Object({
        locationId: Type.Optional(Type.String()),
        serviceGroupId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/setup/v1/services', tbValidator('json', ServiceInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/setup/v1/services/allocations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/allocations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ServiceAllocationUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/allocations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/block/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ServiceBlockUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/block/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/blocks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/calendar',
    tbValidator('json', ServiceCalendarInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/calendar/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ServiceUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/allocations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locationId: Type.Optional(Type.String()),
        resourceId: Type.Optional(Type.String()),
        startDate: Type.Optional(Type.String({ format: 'date-time' })),
        endDate: Type.Optional(Type.String({ format: 'date-time' })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/allocations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ServiceAllocationInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/allocations/bulk',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ServiceAllocationsInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/availability',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id/availability',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AvailabilityInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/block',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ServiceBlockInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/blocks',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ format: 'date-time' })),
        endDate: Type.Optional(Type.String({ format: 'date-time' })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/calendar',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ locationId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/setup/v1/services/:id/deleteimage',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/setup/v1/services/:id/recover',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/setup/v1/services/:id/resources',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        googleAuthReturnUrl: Type.Optional(Type.String()),
        outlookAuthReturnUrl: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/v1/services/:id/uploadimage',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ServiceImageInputModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
