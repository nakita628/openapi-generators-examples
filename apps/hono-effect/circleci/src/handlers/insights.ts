import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const insightsHandler = new Hono()
  .get(
    '/insights/pages/:project-slug/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]),
          ),
          branches: Schema.optionalKey(Schema.Struct({})),
          'workflow-names': Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights/pages/:project-slug/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]).annotate({
              description:
                'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
              jsonSchemaExamples: ['last-90-days'],
            }),
          ),
          branches: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
              jsonSchemaExamples: [['main', 'feature']],
            }),
          ),
          'workflow-names': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
              jsonSchemaExamples: [['build', 'test-and-deploy']],
            }),
          ),
        }).annotate({ description: 'Filters for the project summary metrics and trends.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/time-series/:project-slug/workflows/:workflow-name/jobs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch: Schema.optionalKey(Schema.String),
          granularity: Schema.optionalKey(Schema.Literals(['daily', 'hourly'])),
          'start-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'end-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:org-slug/summary',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug': Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]),
          ),
          'project-names': Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/branches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'workflow-name': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/flaky-tests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page-token': Schema.optionalKey(Schema.String),
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
          'page-token': Schema.optionalKey(Schema.String),
          'start-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'end-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/jobs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page-token': Schema.optionalKey(Schema.String),
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
          'reporting-window': Schema.optionalKey(
            Schema.Literals([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]),
          ),
          'job-name': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/test-metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch: Schema.optionalKey(Schema.String),
          'all-branches': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
