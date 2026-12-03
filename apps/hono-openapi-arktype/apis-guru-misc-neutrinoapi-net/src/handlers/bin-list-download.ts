import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APIErrorSchema } from '../components'

export const binListDownloadHandler = new Hono().get(
  '/bin-list-download',
  describeRoute({
    deprecated: false,
    description: 'Download our entire BIN database for direct use on your own systems',
    operationId: 'BINListDownload',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('File')) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'BIN List Download',
    tags: ['E-commerce'],
  }),
  validator(
    'query',
    type({
      'include-iso3?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include-8digit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
