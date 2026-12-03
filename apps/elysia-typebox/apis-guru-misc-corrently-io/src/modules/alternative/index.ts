import { Elysia } from 'elysia'
import { EaseeChargerSchema, OmmetersSchema } from '../../components/schemas'
import { AlternativeModel } from './model'

export const alternative = new Elysia()
  .model({ EaseeCharger: EaseeChargerSchema, Ommeters: OmmetersSchema })
  .get('/alternative/easee/lastSessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlternativeModel.easeeSessionsQuery,
    response: { 200: AlternativeModel.easeeSessionsResponse200 },
    detail: {
      tags: ['easee'],
      summary:
        'Returns lastSession info for all easee wallboxes (chargers) given user has access to.',
      description: 'Refer to easee.cloud API for details.\n',
      operationId: 'easeeSessions',
    },
  })
  .get('/alternative/ocpp/lastSessions', () => { throw new Error('Not implemented') }, {
    response: { 200: AlternativeModel.ocppSessionsResponse200 },
    detail: {
      tags: ['OCPP'],
      summary: 'Last Session Info',
      description:
        'Returns lastSession info of OCCP Cloud service for clearing in corrently ecosystem. Might be tested via [OCPP cloud simulator](https://ocpp.corrently.cloud).\nLast session Info of managed EV charging stations connected to the correnty ecosystem.\n',
      operationId: 'ocppSessions',
    },
  })
  .get('/alternative/openmeter/activities', () => { throw new Error('Not implemented') }, {
    response: { 200: AlternativeModel.omActivitiesResponse200 },
    detail: {
      tags: ['OpenMETER'],
      summary:
        'Public shared smart meters installed in Germany and available for subservices and exploration.',
      description:
        'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
      operationId: 'omActivities',
    },
  })
  .get('/alternative/openmeter/meters', () => { throw new Error('Not implemented') }, {
    response: { 200: AlternativeModel.omMetersResponse200 },
    detail: {
      tags: ['OpenMETER'],
      summary:
        'Public shared smart meters installed in Germany and available for subservices and exploration.',
      description:
        'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
      operationId: 'omMeters',
    },
  })
  .get('/alternative/openmeter/readings', () => { throw new Error('Not implemented') }, {
    response: { 200: AlternativeModel.omReadingsResponse200 },
    detail: {
      tags: ['OpenMETER'],
      summary:
        'Public shared smart meters installed in Germany and available for subservices and exploration.',
      description:
        'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
      operationId: 'omReadings',
    },
  })
