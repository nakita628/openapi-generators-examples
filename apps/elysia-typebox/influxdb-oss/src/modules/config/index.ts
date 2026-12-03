import { Elysia } from 'elysia'
import { ConfigSchema, ErrorSchema } from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({ Config: ConfigSchema, Error: ErrorSchema })
  .get('/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ConfigModel.GetConfigHeaders,
    response: { 200: 'Config', 401: 'Error', default: 'Error' },
    detail: {
      tags: ['Config', 'System information endpoints'],
      summary: 'Retrieve runtime configuration',
      description:
        'Returns the active runtime configuration of the InfluxDB instance.\n\nIn InfluxDB v2.2+, use this endpoint to view your active runtime configuration,\nincluding flags and environment variables.\n\n#### Related guides\n\n- [View your runtime server configuration](https://docs.influxdata.com/influxdb/latest/reference/config-options/#view-your-runtime-server-configuration)\n',
      operationId: 'GetConfig',
    },
  })
