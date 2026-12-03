import { Elysia } from 'elysia'
import {
  DbaasEndpointRsyslogInputCreateSchema,
  DbaasEndpointRsyslogInputUpdateSchema,
  DbaasEndpointRsyslogOptionalFieldsSchema,
  DbaasExternalEndpointRsyslogOutputSchema,
  EnumExternalEndpointTypesSchema,
  EnumRsyslogFormatSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasExternalEndpointRsyslogModel } from './model'

export const dbaasExternalEndpointRsyslog = new Elysia()
  .model({
    DbaasEndpointRsyslogInputCreate: DbaasEndpointRsyslogInputCreateSchema,
    DbaasEndpointRsyslogInputUpdate: DbaasEndpointRsyslogInputUpdateSchema,
    DbaasEndpointRsyslogOptionalFields: DbaasEndpointRsyslogOptionalFieldsSchema,
    DbaasExternalEndpointRsyslogOutput: DbaasExternalEndpointRsyslogOutputSchema,
    EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema,
    EnumRsyslogFormat: EnumRsyslogFormatSchema,
    Operation: OperationSchema,
  })
  .post('/dbaas-external-endpoint-rsyslog/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointRsyslogModel.createDbaasExternalEndpointRsyslogParams,
    body: 'DbaasEndpointRsyslogInputCreate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Create RSyslog external integration endpoint',
      operationId: 'create-dbaas-external-endpoint-rsyslog',
    },
  })
  .get('/dbaas-external-endpoint-rsyslog/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointRsyslogModel.getDbaasExternalEndpointRsyslogParams,
    response: { 200: 'DbaasExternalEndpointRsyslogOutput' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get RSyslog external integration endpoint settings',
      operationId: 'get-dbaas-external-endpoint-rsyslog',
    },
  })
  .put('/dbaas-external-endpoint-rsyslog/:endpoint-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointRsyslogModel.updateDbaasExternalEndpointRsyslogParams,
    body: 'DbaasEndpointRsyslogInputUpdate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Update RSyslog external integration endpoint',
      operationId: 'update-dbaas-external-endpoint-rsyslog',
    },
  })
  .delete('/dbaas-external-endpoint-rsyslog/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointRsyslogModel.deleteDbaasExternalEndpointRsyslogParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Delete RSyslog external integration endpoint',
      operationId: 'delete-dbaas-external-endpoint-rsyslog',
    },
  })
