import { Elysia, t } from 'elysia'
import { PingModel } from './model'

export const ping = new Elysia()
  .get('/ping', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Ping', 'System information endpoints'],
      summary: 'Get the status of the instance',
      description:
        "Retrieves the status and InfluxDB version of the instance.\n\nUse this endpoint to monitor uptime for the InfluxDB instance. The response\nreturns a HTTP `204` status code to inform you the instance is available.\n\n#### InfluxDB Cloud\n\n- Isn't versioned and doesn't return `X-Influxdb-Version` in the headers.\n\n#### Related guides\n\n- [Influx ping](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/ping/)\n",
      operationId: 'GetPing',
    },
  })
  .head('/ping', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Ping'],
      summary: 'Get the status of the instance',
      description:
        "Returns the status and InfluxDB version of the instance.\n\nUse this endpoint to monitor uptime for the InfluxDB instance. The response\nreturns a HTTP `204` status code to inform you the instance is available.\n\n#### InfluxDB Cloud\n\n- Isn't versioned and doesn't return `X-Influxdb-Version` in the headers.\n\n#### Related guides\n\n- [Influx ping](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/ping/)\n",
      operationId: 'HeadPing',
    },
  })
