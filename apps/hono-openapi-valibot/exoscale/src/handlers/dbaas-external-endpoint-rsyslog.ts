import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ name: v.string() })),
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
    validator(
      'param',
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
