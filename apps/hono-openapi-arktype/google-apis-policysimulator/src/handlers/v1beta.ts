import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GoogleLongrunningListOperationsResponseSchema } from '../components'

export const v1betaHandler = new Hono().get(
  '/v1beta/:name',
  describeRoute({
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
    operationId: 'policysimulator.projects.locations.replays.operations.list',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(GoogleLongrunningListOperationsResponseSchema) },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
    ],
    tags: ['projects'],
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
