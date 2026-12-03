import { Hono } from 'hono'
import {
  getConsumerV1AppointmentsHandler,
  postConsumerV1AppointmentsHandler,
  getConsumerV1AppointmentsBookingfieldsHandler,
  getConsumerV1AppointmentsCustomfieldsHandler,
  getConsumerV1AppointmentsIdHandler,
  deleteConsumerV1AppointmentsIdHandler,
  putConsumerV1AppointmentsIdBookHandler,
  putConsumerV1AppointmentsIdCancelHandler,
  putConsumerV1AppointmentsIdConfirmHandler,
  putConsumerV1AppointmentsIdNoshowHandler,
  putConsumerV1AppointmentsIdRescheduleHandler,
  putConsumerV1AppointmentsIdReserveHandler,
  getConsumerV1AvailabilityServiceIdStartDateEndDateHandler,
  getConsumerV1AvailabilityServiceIdStartDateEndDateDaysHandler,
  getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableHandler,
  getConsumerV1CustomersHandler,
  postConsumerV1CustomersHandler,
  getConsumerV1CustomersBookingfieldsHandler,
  getConsumerV1CustomersCountriesHandler,
  getConsumerV1CustomersCustomfieldsHandler,
  getConsumerV1CustomersStatesHandler,
  getConsumerV1CustomersIdHandler,
  putConsumerV1CustomersIdHandler,
  deleteConsumerV1CustomersIdHandler,
  getConsumerV1LocationsHandler,
  getConsumerV1LocationsIdHandler,
  getConsumerV1ResourcegroupsHandler,
  getConsumerV1ResourcegroupsIdHandler,
  getConsumerV1ResourcesHandler,
  getConsumerV1ResourcesIdHandler,
  getConsumerV1ResourcesIdServicesHandler,
  getConsumerV1ServicegroupsHandler,
  getConsumerV1ServicegroupsIdHandler,
  getConsumerV1ServicesHandler,
  getConsumerV1ServicesAllocationsIdHandler,
  getConsumerV1ServicesIdHandler,
  getConsumerV1ServicesIdAllocationsHandler,
  getConsumerV1ServicesIdResourcesHandler,
} from '../routes'

export const consumerHandler = new Hono()
  .get(
    '/consumer/v1/appointments',
    getConsumerV1AppointmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumer/v1/appointments',
    postConsumerV1AppointmentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/appointments/bookingfields',
    getConsumerV1AppointmentsBookingfieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/appointments/customfields',
    getConsumerV1AppointmentsCustomfieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/appointments/:id',
    getConsumerV1AppointmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/consumer/v1/appointments/:id',
    deleteConsumerV1AppointmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/consumer/v1/appointments/:id/book',
    putConsumerV1AppointmentsIdBookHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/consumer/v1/appointments/:id/cancel',
    putConsumerV1AppointmentsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/consumer/v1/appointments/:id/confirm',
    putConsumerV1AppointmentsIdConfirmHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/consumer/v1/appointments/:id/noshow',
    putConsumerV1AppointmentsIdNoshowHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/consumer/v1/appointments/:id/reschedule',
    putConsumerV1AppointmentsIdRescheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/consumer/v1/appointments/:id/reserve',
    putConsumerV1AppointmentsIdReserveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/availability/:serviceId/:startDate/:endDate',
    getConsumerV1AvailabilityServiceIdStartDateEndDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/availability/:serviceId/:startDate/:endDate/days',
    getConsumerV1AvailabilityServiceIdStartDateEndDateDaysHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/consumer/v1/availability/:serviceId/:startDate/:endDate/unavailable',
    getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/consumer/v1/customers',
    getConsumerV1CustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/consumer/v1/customers',
    postConsumerV1CustomersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/customers/bookingfields',
    getConsumerV1CustomersBookingfieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/customers/countries',
    getConsumerV1CustomersCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/customers/customfields',
    getConsumerV1CustomersCustomfieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/customers/states',
    getConsumerV1CustomersStatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/customers/:id',
    getConsumerV1CustomersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/consumer/v1/customers/:id',
    putConsumerV1CustomersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/consumer/v1/customers/:id',
    deleteConsumerV1CustomersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/locations',
    getConsumerV1LocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/locations/:id',
    getConsumerV1LocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/resourcegroups',
    getConsumerV1ResourcegroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/resourcegroups/:id',
    getConsumerV1ResourcegroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/resources',
    getConsumerV1ResourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/resources/:id',
    getConsumerV1ResourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/resources/:id/services',
    getConsumerV1ResourcesIdServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/servicegroups',
    getConsumerV1ServicegroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/servicegroups/:id',
    getConsumerV1ServicegroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/services',
    getConsumerV1ServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/services/allocations/:id',
    getConsumerV1ServicesAllocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/services/:id',
    getConsumerV1ServicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/services/:id/allocations',
    getConsumerV1ServicesIdAllocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumer/v1/services/:id/resources',
    getConsumerV1ServicesIdResourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
