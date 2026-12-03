import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SamplingStrategyNameSchema, NullableDoubleSchema } from '../components'

export const traceSummariesHandler = new Hono().post(
  '/TraceSummaries',
  sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      StartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start of the time frame for which to retrieve traces.'),
      ),
      EndTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end of the time frame for which to retrieve traces.'),
      ),
      TimeRangeType: v.optional(
        v.pipe(
          v.picklist(['TraceId', 'Event']),
          v.description(
            'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
          ),
        ),
      ),
      Sampling: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set to <code>true</code> to get summaries for only a subset of available traces.',
          ),
        ),
      ),
      SamplingStrategy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Name: v.intersect([
                SamplingStrategyNameSchema,
                v.pipe(v.any(), v.description('The name of a sampling rule.')),
              ]),
              Value: v.intersect([
                NullableDoubleSchema,
                v.pipe(v.any(), v.description('The value of a sampling rule.')),
              ]),
            }),
          ),
          v.description('The name and value of a sampling rule to apply to a trace summary.'),
        ),
      ),
      FilterExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
          ),
        ),
      ),
      NextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specify the pagination token returned by a previous request to retrieve the next page of results.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
