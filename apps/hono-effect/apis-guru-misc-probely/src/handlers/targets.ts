import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  APIKeySchema,
  AssetSchema,
  FindingBulkIdsSchema,
  FindingBulkRetestSchema,
  FindingBulkUpdateSchema,
  FindingUpdateSchema,
  JiraFindingSchema,
  JiraScopeSchema,
  SiteSchema,
  SlackSchema,
  TargetSchema,
  WebhookSchema,
  FindingStateSchema,
  IdSchema,
  RecurrenceSchema,
  ScanDateTimeSchema,
  ScanStatusSchema,
  TargetIdsSchema,
  VerificationTypeSchema,
} from '../components'

export const targetsHandler = new Hono()
  .get(
    '/targets/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/targets/', sValidator('json', Schema.toStandardSchemaV1(TargetSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/targets/activate/',
    sValidator('json', Schema.toStandardSchemaV1(TargetIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/targets/all/average_fix_time/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/needs_attention_pie/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/needs_attention_top/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/risk_trend/', (c) => { throw new Error('Not implemented') })
  .get(
    '/targets/all/scans/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
          started: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
              ),
            ),
          ),
          status: Schema.optionalKey(ScanStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/scheduledscans/expanded/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/targets/all/severity_trend/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/top_vulns/', (c) => { throw new Error('Not implemented') })
  .post(
    '/targets/archive/',
    sValidator('json', Schema.toStandardSchemaV1(TargetIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/archived/',
    sValidator('json', Schema.toStandardSchemaV1(TargetIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(TargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(TargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/assets/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/assets/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/assets/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/:id/verify/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ type: VerificationTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/average_fix_time/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/events/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/events/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scan: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          severity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([10, 20, 30])))
              .annotate({
                description:
                  'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
              }),
          ),
          state: Schema.optionalKey(FindingStateSchema),
          assignee: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          label: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/report/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(FindingBulkIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/retest/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(FindingBulkRetestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/bulk/update/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(FindingBulkUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/report/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FindingUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FindingUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JiraFindingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JiraFindingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JiraFindingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JiraFindingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/log/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/:id/retest/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-cloud/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-cloud/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(JiraScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-cloud/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(JiraScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-server/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-server/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(JiraScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-server/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(JiraScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/slack/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/slack/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(SlackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/slack/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(SlackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/keys/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(APIKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/keys/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/risk_trend/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scan_now/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scan_profile: Schema.optionalKey(
            Schema.Literals(['safe', 'normal', 'full', 'lightning']).annotate({
              description: "Override the target's `scan_profile`.\n",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
          started: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
              ),
            ),
          ),
          status: Schema.optionalKey(ScanStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/dates/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/retrieve_page/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scans/:id/cancel/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/endpoints/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/default/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/owasp/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/pci/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scheduledscans/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_time: ScanDateTimeSchema,
          recurrence: Schema.optionalKey(RecurrenceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/expanded/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_time: ScanDateTimeSchema,
          recurrence: Schema.optionalKey(RecurrenceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_time: ScanDateTimeSchema,
          recurrence: Schema.optionalKey(RecurrenceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/severity_trend/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/site/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/site/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/site/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/site/verify/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ type: VerificationTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/top_vulns/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/webhooks/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/webhooks/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/webhooks/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/webhooks/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
