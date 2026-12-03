import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { EnumExternalEndpointTypesSchema } from '../components'

export const dbaasExternalEndpointTypesHandler = new Hono().get(
  '/dbaas-external-endpoint-types',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  'endpoint-types': Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(EnumExternalEndpointTypesSchema),
                        'service-types': Schema.optionalKey(Schema.Array(Schema.String)),
                        title: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description:
      '[BETA] List available external endpoint types and their schemas for DBaaS external integrations',
    summary: '',
    operationId: 'list-dbaas-external-endpoint-types',
  }),
  (c) => { throw new Error('Not implemented') },
)
