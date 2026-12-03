import { Elysia } from 'elysia'
import { ErrorSchema, FlagsSchema } from '../../components/schemas'
import { FlagsModel } from './model'

export const flags = new Elysia()
  .model({ Error: ErrorSchema, Flags: FlagsSchema })
  .get('/flags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: FlagsModel.GetFlagsHeaders,
    response: { 200: 'Flags', 401: FlagsModel.GetFlagsResponse401, 500: 'Error', default: 'Error' },
    detail: {
      tags: ['Config'],
      summary: 'Retrieve feature flags',
      description:
        'Retrieves the feature flag key-value pairs configured for the InfluxDB\ninstance.\n_Feature flags_ are configuration options used to develop and test\nexperimental InfluxDB features and are intended for internal use only.\n\nThis endpoint represents the first step in the following three-step process\nto configure feature flags:\n\n1. Use [token authentication](#section/Authentication/TokenAuthentication) or a [user session](#tag/Signin) with this endpoint to retrieve\n   feature flags and their values.\n2. Follow the instructions to [enable, disable, or override values for feature flags](https://docs.influxdata.com/influxdb/latest/reference/config-options/#feature-flags).\n3. **Optional**: To confirm that your change is applied, do one of the following:\n\n   - Send a request to this endpoint to retrieve the current feature flag values.\n   - Send a request to the [`GET /api/v2/config` endpoint](#operation/GetConfig) to retrieve the\n     current runtime server configuration.\n\n#### Related guides\n\n- [InfluxDB configuration options](https://docs.influxdata.com/influxdb/latest/reference/config-options/)\n',
      operationId: 'GetFlags',
    },
  })
