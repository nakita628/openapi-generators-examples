import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EnumExternalEndpointTypesSchema,
  OperationSchema,
  DbaasServiceNameSchema,
} from '../components'

export const dbaasExternalEndpointHandler = new Hono()
  .put(
    '/dbaas-external-endpoint/:source-service-name/attach',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description:
        '[BETA] Create a new DBaaS connection between a DBaaS service and an external service',
      summary: '',
      operationId: 'attach-dbaas-service-to-endpoint',
    }),
    validator('param', v.object({ 'source-service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({
        'dest-endpoint-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('External endpoint id'),
        ),
        type: v.pipe(EnumExternalEndpointTypesSchema, v.description('External endpoint type')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint/:source-service-name/detach',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Detach a DBaaS external integration from a service',
      summary: '',
      operationId: 'detach-dbaas-service-from-endpoint',
    }),
    validator('param', v.object({ 'source-service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({
        'integration-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('External Integration ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
