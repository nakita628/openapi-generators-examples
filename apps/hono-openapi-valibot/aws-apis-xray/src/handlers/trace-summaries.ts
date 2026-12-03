import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetTraceSummariesResultSchema,
  SamplingStrategyNameSchema,
  NullableDoubleSchema,
} from '../components'

export const traceSummariesHandler = new Hono().post(
  '/TraceSummaries',
  describeRoute({
    operationId: 'GetTraceSummaries',
    description:
      '<p>Retrieves IDs and annotations for traces available for a specified time frame using an optional filter. To get the full traces, pass the trace IDs to <code>BatchGetTraces</code>.</p> <p>A filter expression can target traced requests that hit specific service nodes or edges, have errors, or come from a known user. For example, the following filter expression targets traces that pass through <code>api.example.com</code>:</p> <p> <code>service("api.example.com")</code> </p> <p>This filter expression finds traces that have an annotation named <code>account</code> with the value <code>12345</code>:</p> <p> <code>annotation.account = "12345"</code> </p> <p>For a full list of indexed fields and keywords that you can use in filter expressions, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-console-filters.html">Using Filter Expressions</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetTraceSummariesResultSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ NextToken: v.string() }))),
  validator(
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
  validator(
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
