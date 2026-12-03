import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DbaasEndpointRsyslogInputUpdateSchema,
  OperationSchema,
  DbaasExternalEndpointRsyslogOutputSchema,
  DbaasEndpointRsyslogInputCreateSchema,
} from '../components'

export const dbaasExternalEndpointRsyslogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-rsyslog/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Create RSyslog external integration endpoint',
      summary: '',
      operationId: 'create-dbaas-external-endpoint-rsyslog',
    }),
    validator('param', type({ name: 'string' })),
    validator('json', DbaasEndpointRsyslogInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(DbaasExternalEndpointRsyslogOutputSchema) },
          },
        },
      },
      description: '[BETA] Get RSyslog external integration endpoint settings',
      summary: '',
      operationId: 'get-dbaas-external-endpoint-rsyslog',
    }),
    validator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Update RSyslog external integration endpoint',
      summary: '',
      operationId: 'update-dbaas-external-endpoint-rsyslog',
    }),
    validator('param', type({ 'endpoint-id': 'string.uuid' })),
    validator('json', DbaasEndpointRsyslogInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Delete RSyslog external integration endpoint',
      summary: '',
      operationId: 'delete-dbaas-external-endpoint-rsyslog',
    }),
    validator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
