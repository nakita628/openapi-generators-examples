import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  LineProtocolErrorSchema,
  LineProtocolLengthErrorSchema,
} from '../../components/schemas'
import { WriteModel } from './model'

export const write = new Elysia()
  .model({
    Error: ErrorSchema,
    LineProtocolError: LineProtocolErrorSchema,
    LineProtocolLengthError: LineProtocolLengthErrorSchema,
  })
  .post('/write', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WriteModel.PostWriteQuery,
    headers: WriteModel.PostWriteHeaders,
    response: {
      204: t.Void(),
      400: 'LineProtocolError',
      401: WriteModel.PostWriteResponse401,
      404: 'Error',
      413: 'LineProtocolLengthError',
      429: t.Void(),
      500: 'Error',
      503: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['Data I/O endpoints', 'Write'],
      summary: 'Write data',
      description:
        'Writes data to a bucket.\n\nUse this endpoint to send data in [line protocol](https://docs.influxdata.com/influxdb/latest/reference/syntax/line-protocol/) format to InfluxDB.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a write request:\n\n  1. Validates the request and queues the write.\n  2. If queued, responds with _success_ (HTTP `2xx` status code); _error_ otherwise.\n  3. Handles the delete asynchronously and reaches eventual consistency.\n\n  To ensure that InfluxDB Cloud handles writes and deletes in the order you request them,\n  wait for a success response (HTTP `2xx` status code) before you send the next request.\n\n  Because writes and deletes are asynchronous, your change might not yet be readable\n  when you receive the response.\n\n#### InfluxDB OSS\n\n- Validates the request and handles the write synchronously.\n- If all points were written successfully, responds with HTTP `2xx` status code;\n  otherwise, returns the first line that failed.\n\n#### Required permissions\n\n- `write-buckets` or `write-bucket BUCKET_ID`.\n\n *`BUCKET_ID`* is the ID of the destination bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`write` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Write data with the InfluxDB API](https://docs.influxdata.com/influxdb/latest/write-data/developer-tools/api)\n- [Optimize writes to InfluxDB](https://docs.influxdata.com/influxdb/latest/write-data/best-practices/optimize-writes/)\n- [Troubleshoot issues writing data](https://docs.influxdata.com/influxdb/latest/write-data/troubleshoot/)\n',
      operationId: 'PostWrite',
    },
  })
