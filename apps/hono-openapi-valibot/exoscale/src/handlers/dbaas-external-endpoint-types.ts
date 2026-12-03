import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  'endpoint-types': v.array(
                    v.partial(
                      v.object({
                        type: EnumExternalEndpointTypesSchema,
                        'service-types': v.array(v.string()),
                        title: v.string(),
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
