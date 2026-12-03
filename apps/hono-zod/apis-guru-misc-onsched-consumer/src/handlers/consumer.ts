import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AppointmentBookModelSchema,
  AppointmentInitialModelSchema,
  AppointmentNoShowModelSchema,
  AppointmentRescheduleModelSchema,
  AppointmentReserveModelSchema,
  CustomerInputModelSchema,
  CustomerUpdateModelSchema,
  ServiceSortOrderSchema,
  ServicesScopeSchema,
} from '../components'

export const consumerHandler = new Hono()
  .get(
    '/consumer/v1/appointments',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        phone: z.string().exactOptional(),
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
  .post(
    '/consumer/v1/appointments',
    sValidator('query', z.object({ completeBooking: z.string().exactOptional() })),
    sValidator('json', AppointmentInitialModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/appointments/bookingfields',
    sValidator('query', z.object({ locationId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/appointments/customfields',
    sValidator('query', z.object({ locationId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/appointments/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumer/v1/appointments/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumer/v1/appointments/:id/book',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AppointmentBookModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumer/v1/appointments/:id/cancel',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumer/v1/appointments/:id/confirm',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ undo: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumer/v1/appointments/:id/noshow',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', AppointmentNoShowModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumer/v1/appointments/:id/reschedule',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AppointmentRescheduleModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumer/v1/appointments/:id/reserve',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ sendNotifications: z.stringbool().exactOptional() })),
    sValidator('json', AppointmentReserveModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/availability/:serviceId/:startDate/:endDate',
    sValidator(
      'param',
      z.object({
        serviceId: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        startTime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        endTime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        locationId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        resourceGroupId: z.string().exactOptional(),
        resourceIds: z.string().exactOptional(),
        roundRobin: z.string().exactOptional(),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timezoneName: z.string().exactOptional(),
        tzOffset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        destination: z.string().exactOptional(),
        dayAvailabilityStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        dayAvailability: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        firstDayAvailable: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/availability/:serviceId/:startDate/:endDate/days',
    sValidator(
      'param',
      z.object({
        serviceId: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        tzOffset: z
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
    '/consumer/v1/availability/:serviceId/:startDate/:endDate/unavailable',
    sValidator(
      'param',
      z.object({
        serviceId: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tzOffset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        skipTimePastUnavailability: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/customers',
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
  .post('/consumer/v1/customers', sValidator('json', CustomerInputModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/consumer/v1/customers/bookingfields',
    sValidator('query', z.object({ locationId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/consumer/v1/customers/countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/consumer/v1/customers/customfields',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        leadQuestions: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/customers/states',
    sValidator('query', z.object({ country: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/consumer/v1/customers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/consumer/v1/customers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CustomerUpdateModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumer/v1/customers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/locations',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        nearestTo: z.string().exactOptional(),
        proximity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        units: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        friendlyId: z.string().exactOptional(),
        regionId: z.string().exactOptional(),
        ignorePrimary: z.stringbool().exactOptional(),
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
  .get('/consumer/v1/locations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/consumer/v1/resourcegroups',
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
  .get(
    '/consumer/v1/resourcegroups/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/resources',
    sValidator(
      'query',
      z.object({
        locationId: z.string().exactOptional(),
        resourceGroupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        sortOrder: z.string().exactOptional(),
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
    '/consumer/v1/resources/:id',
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
    '/consumer/v1/resources/:id/services',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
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
  .get(
    '/consumer/v1/servicegroups',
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
  .get(
    '/consumer/v1/servicegroups/:id',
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
    '/consumer/v1/services',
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
        defaultService: z.stringbool().exactOptional(),
        allLocations: z.stringbool().exactOptional(),
        scope: ServicesScopeSchema.exactOptional(),
        name: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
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
        sortOrder: ServiceSortOrderSchema.exactOptional(),
        sortDescending: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/services/allocations/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer/v1/services/:id',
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
    '/consumer/v1/services/:id/allocations',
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
  .get(
    '/consumer/v1/services/:id/resources',
    sValidator('param', z.object({ id: z.string() })),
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
