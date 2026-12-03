import { Elysia } from 'elysia'
import {
  AchPrenotificationSchema,
  AchPrenotificationListSchema,
  CreateAnAchPrenotificationParametersSchema,
  ErrorSchema,
} from '../../components/schemas'
import { AchPrenotificationsModel } from './model'

export const achPrenotifications = new Elysia()
  .model({
    AchPrenotification: AchPrenotificationSchema,
    AchPrenotificationList: AchPrenotificationListSchema,
    CreateAnAchPrenotificationParameters: CreateAnAchPrenotificationParametersSchema,
    Error: ErrorSchema,
  })
  .get('/ach_prenotifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: AchPrenotificationsModel.list_ach_prenotificationsQuery,
    response: { 200: 'AchPrenotificationList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List ACH Prenotifications',
      operationId: 'list_ach_prenotifications',
    },
  })
  .post('/ach_prenotifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnAchPrenotificationParameters',
    response: { 200: 'AchPrenotification', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Create an ACH Prenotification',
      operationId: 'create_an_ach_prenotification',
    },
  })
  .get('/ach_prenotifications/:ach_prenotification_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AchPrenotificationsModel.retrieve_an_ach_prenotificationParams,
    response: { 200: 'AchPrenotification', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an ACH Prenotification',
      operationId: 'retrieve_an_ach_prenotification',
    },
  })
