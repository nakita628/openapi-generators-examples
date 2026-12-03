import { Elysia } from 'elysia'
import {
  TypesDurationLargeSchema,
  IndicesTypesDownsampleConfigSchema,
  IndicesTypesSamplingMethodSchema,
} from '../../components/schemas'
import { DownsampleModel } from './model'

export const downsample = new Elysia()
  .model({
    TypesDurationLarge: TypesDurationLargeSchema,
    IndicesTypesDownsampleConfig: IndicesTypesDownsampleConfigSchema,
    IndicesTypesSamplingMethod: IndicesTypesSamplingMethodSchema,
  })
  .post('/:alias/_downsample/:target_index', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DownsampleModel.indicesDownsampleParams,
    body: 'IndicesTypesDownsampleConfig',
    response: { 200: DownsampleModel.indicesDownsampleResponse200 },
    detail: {
      tags: ['data stream'],
      summary: 'Downsample an index',
      description:
        'Downsamples a time series (TSDS) index and reduces its size by keeping the last value or by pre-aggregating metrics:\n\n- When running in `aggregate` mode, it pre-calculates and stores statistical summaries (`min`, `max`, `sum`, `value_count` and `avg`)\nfor each metric field grouped by a configured time interval and their dimensions.\n- When running in `last_value` mode, it keeps the last value for each metric in the configured interval and their dimensions.\n\nFor example, a TSDS index that contains metrics sampled every 10 seconds can be downsampled to an hourly index.\nAll documents within an hour interval are summarized and stored as a single document in the downsample index.\n\nNOTE: Only indices in a time series data stream are supported.\nNeither field nor document level security can be defined on the source index.\nThe source index must be read-only (`index.blocks.write: true`).\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-downsample',
    },
  })
