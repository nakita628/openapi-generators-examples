import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  FilterSchema,
  IntegerSchema,
  OccurrenceDayRequestSetSchema,
  StringSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { ActionDescribescheduledinstanceavailabilityModel } from './model'

export const actionDescribescheduledinstanceavailability = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    Filter: FilterSchema,
    Integer: IntegerSchema,
    OccurrenceDayRequestSet: OccurrenceDayRequestSetSchema,
    String: StringSchema,
    ValueStringList: ValueStringListSchema,
  })
  .get('/#Action=DescribeScheduledInstanceAvailability', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribescheduledinstanceavailabilityModel.GET_DescribeScheduledInstanceAvailabilityQuery,
    headers:
      ActionDescribescheduledinstanceavailabilityModel.GET_DescribeScheduledInstanceAvailabilityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Finds available schedules that meet the specified criteria.</p> <p>You can search for an available schedule no more than 3 months in advance. You must meet the minimum required duration of 1,200 hours per year. For example, the minimum daily schedule is 4 hours, the minimum weekly schedule is 24 hours, and the minimum monthly schedule is 100 hours.</p> <p>After you find a schedule that meets your needs, call <a>PurchaseScheduledInstances</a> to purchase Scheduled Instances with that schedule.</p>',
      operationId: 'GET_DescribeScheduledInstanceAvailability',
    },
  })
  .post('/#Action=DescribeScheduledInstanceAvailability', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribescheduledinstanceavailabilityModel.POST_DescribeScheduledInstanceAvailabilityQuery,
    headers:
      ActionDescribescheduledinstanceavailabilityModel.POST_DescribeScheduledInstanceAvailabilityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Finds available schedules that meet the specified criteria.</p> <p>You can search for an available schedule no more than 3 months in advance. You must meet the minimum required duration of 1,200 hours per year. For example, the minimum daily schedule is 4 hours, the minimum weekly schedule is 24 hours, and the minimum monthly schedule is 100 hours.</p> <p>After you find a schedule that meets your needs, call <a>PurchaseScheduledInstances</a> to purchase Scheduled Instances with that schedule.</p>',
      operationId: 'POST_DescribeScheduledInstanceAvailability',
    },
  })
