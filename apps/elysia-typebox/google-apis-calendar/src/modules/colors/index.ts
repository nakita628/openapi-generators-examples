import { Elysia } from 'elysia'
import { ColorDefinitionSchema, ColorsSchema } from '../../components/schemas'
import { ColorsModel } from './model'

export const colors = new Elysia()
  .model({ ColorDefinition: ColorDefinitionSchema, Colors: ColorsSchema })
  .get('/colors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ColorsModel.calendarColorsGetQuery,
    response: { 200: 'Colors' },
    detail: {
      tags: ['colors'],
      description: 'Returns the color definitions for calendars and events.',
      operationId: 'calendar.colors.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
    },
  })
