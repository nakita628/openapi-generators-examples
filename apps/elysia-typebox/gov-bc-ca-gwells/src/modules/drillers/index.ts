import { Elysia } from 'elysia'
import {
  ApplicationListSchema,
  ApplicationStatusCodeSchema,
  OrganizationListSchema,
  PersonListSchema,
  PersonNameSchema,
  QualificationSchema,
  RegistrationsListSchema,
  RegistrationsNumberSchema,
  SubactivitySchema,
} from '../../components/schemas'
import { DrillersModel } from './model'

export const drillers = new Elysia()
  .model({
    ApplicationList: ApplicationListSchema,
    ApplicationStatusCode: ApplicationStatusCodeSchema,
    OrganizationList: OrganizationListSchema,
    PersonList: PersonListSchema,
    PersonName: PersonNameSchema,
    Qualification: QualificationSchema,
    RegistrationsList: RegistrationsListSchema,
    RegistrationsNumber: RegistrationsNumberSchema,
    Subactivity: SubactivitySchema,
  })
  .get('/drillers', ({ query }) => { throw new Error('Not implemented') }, {
    query: DrillersModel.drillers_listQuery,
    response: { 200: DrillersModel.drillers_listResponse200 },
    detail: {
      tags: ['drillers'],
      description: 'Returns a list of all person records',
      operationId: 'drillers_list',
    },
  })
  .get('/drillers/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: DrillersModel.drillers_names_listQuery,
    response: { 200: DrillersModel.drillers_names_listResponse200 },
    detail: {
      tags: ['drillers'],
      description: 'Search for a person in the Register',
      operationId: 'drillers_names_list',
    },
  })
  .get('/drillers/:person_guid/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: DrillersModel.drillers_files_listParams,
    response: { 200: DrillersModel.drillers_files_listResponse200 },
    detail: {
      tags: ['drillers'],
      description: 'list files found for the aquifer identified in the uri',
      operationId: 'drillers_files_list',
    },
  })
