import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const pingHandler = new Hono()
  .get(
    '/ping',
    describeRoute({
      operationId: 'GetPing',
      summary: 'Get the status of the instance',
      description:
        "Retrieves the status and InfluxDB version of the instance.\n\nUse this endpoint to monitor uptime for the InfluxDB instance. The response\nreturns a HTTP `204` status code to inform you the instance is available.\n\n#### InfluxDB Cloud\n\n- Isn't versioned and doesn't return `X-Influxdb-Version` in the headers.\n\n#### Related guides\n\n- [Influx ping](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/ping/)\n",
      servers: [{ url: '' }],
      tags: ['Ping', 'System information endpoints'],
      responses: {
        '204': {
          description: 'Success.\nHeaders contain InfluxDB version information.\n',
          headers: {
            'X-Influxdb-Build': {
              schema: { type: 'string' },
              description: 'The type of InfluxDB build.\n',
            },
            'X-Influxdb-Version': {
              schema: { type: 'integer' },
              description:
                "The version of InfluxDB.\n\n#### InfluxDB Cloud\n  - Doesn't return version.\n",
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/ping',
    describeRoute({
      operationId: 'HeadPing',
      summary: 'Get the status of the instance',
      description:
        "Returns the status and InfluxDB version of the instance.\n\nUse this endpoint to monitor uptime for the InfluxDB instance. The response\nreturns a HTTP `204` status code to inform you the instance is available.\n\n#### InfluxDB Cloud\n\n- Isn't versioned and doesn't return `X-Influxdb-Version` in the headers.\n\n#### Related guides\n\n- [Influx ping](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/ping/)\n",
      servers: [{ url: '' }],
      tags: ['Ping'],
      responses: {
        '204': {
          description: 'Success.\nHeaders contain InfluxDB version information.\n',
          headers: {
            'X-Influxdb-Build': {
              schema: { type: 'string' },
              description: 'The type of InfluxDB build.',
            },
            'X-Influxdb-Version': {
              schema: { type: 'integer' },
              description:
                "The version of InfluxDB.\n\n#### InfluxDB Cloud\n- Doesn't return version.\n",
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
