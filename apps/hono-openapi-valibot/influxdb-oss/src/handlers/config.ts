import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ConfigSchema, GeneralServerErrorResponse } from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    operationId: 'GetConfig',
    tags: ['Config', 'System information endpoints'],
    summary: 'Retrieve runtime configuration',
    description:
      'Returns the active runtime configuration of the InfluxDB instance.\n\nIn InfluxDB v2.2+, use this endpoint to view your active runtime configuration,\nincluding flags and environment variables.\n\n#### Related guides\n\n- [View your runtime server configuration](https://docs.influxdata.com/influxdb/latest/reference/config-options/#view-your-runtime-server-configuration)\n',
    responses: {
      '200': {
        description:
          'Success.\nThe response body contains the active runtime configuration of the InfluxDB instance.\n',
        content: { 'application/json': { schema: resolver(ConfigSchema) } },
      },
      '401': GeneralServerErrorResponse,
      default: GeneralServerErrorResponse,
    },
  }),
  validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
