import { Elysia } from 'elysia'
import { Psd2RegistrationSchema, Psd2RegistrationLogSchema } from '../../components/schemas'
import { Psd2RegistrationsModel } from './model'

export const psd2Registrations = new Elysia()
  .model({
    Psd2Registration: Psd2RegistrationSchema,
    Psd2RegistrationLog: Psd2RegistrationLogSchema,
  })
  .get('/psd2-registrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: Psd2RegistrationsModel.getPsd2RegistrationsQuery,
    response: { 200: Psd2RegistrationsModel.getPsd2RegistrationsResponse200 },
    detail: {
      tags: ['Banks'],
      summary: 'Get details on all psd2 registrations',
      operationId: 'getPsd2Registrations',
    },
  })
  .get('/psd2-registrations/:id_psd2-registration', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Psd2RegistrationsModel.getPsd2RegistrationsById_psd2RegistrationParams,
    query: Psd2RegistrationsModel.getPsd2RegistrationsById_psd2RegistrationQuery,
    response: { 200: 'Psd2Registration' },
    detail: {
      tags: ['Banks'],
      summary: 'Get details for a given psd2 registration',
      operationId: 'getPsd2RegistrationsById_psd2Registration',
    },
  })
  .get('/psd2-registrations/:id_psd2registration/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Psd2RegistrationsModel.getPsd2RegistrationsById_psd2registrationLogsParams,
    query: Psd2RegistrationsModel.getPsd2RegistrationsById_psd2registrationLogsQuery,
    response: {
      200: Psd2RegistrationsModel.getPsd2RegistrationsById_psd2registrationLogsResponse200,
    },
    detail: {
      tags: ['Banks'],
      summary: 'Get psd2 registration logs.',
      description:
        'Get logs of psd2 registration. By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      operationId: 'getPsd2RegistrationsById_psd2registrationLogs',
    },
  })
