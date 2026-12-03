import { Elysia } from 'elysia'
import {
  HolidaysHolidaySchema,
  ShippingsettingsGetSupportedHolidaysResponseSchema,
} from '../../components/schemas'
import { SupportedholidaysModel } from './model'

export const supportedholidays = new Elysia()
  .model({
    HolidaysHoliday: HolidaysHolidaySchema,
    ShippingsettingsGetSupportedHolidaysResponse:
      ShippingsettingsGetSupportedHolidaysResponseSchema,
  })
  .get('/:cssGroupId/supportedHolidays', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SupportedholidaysModel.contentShippingsettingsGetsupportedholidaysParams,
    query: SupportedholidaysModel.contentShippingsettingsGetsupportedholidaysQuery,
    response: { 200: 'ShippingsettingsGetSupportedHolidaysResponse' },
    detail: {
      tags: ['shippingsettings'],
      description: 'Retrieves supported holidays for an account.',
      operationId: 'content.shippingsettings.getsupportedholidays',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
