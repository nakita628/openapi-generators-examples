import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetGoogleUpdatedLodgingResponseSchema, LodgingSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    describeRoute({
      description: 'Returns the Lodging of a specific location.',
      operationId: 'mybusinesslodging.locations.getLodging',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LodgingSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'readMask?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/:name',
    describeRoute({
      description: 'Updates the Lodging of a specific location.',
      operationId: 'mybusinesslodging.locations.updateLodging',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LodgingSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'updateMask?': 'string',
      }),
    ),
    validator('json', LodgingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name:getGoogleUpdated',
    describeRoute({
      description: 'Returns the Google updated Lodging of a specific location.',
      operationId: 'mybusinesslodging.locations.lodging.getGoogleUpdated',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetGoogleUpdatedLodgingResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'readMask?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
