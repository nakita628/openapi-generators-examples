import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ASRSchema,
  CONVERSATIONSSchema,
  INAPPVOICESchema,
  MESSAGESSchema,
  NUMBERINSIGHTSchema,
  SMSSchema,
  VERIFYAPISchema,
  VOICECALLSchema,
  WEBSOCKETCALLSchema,
  InstanceSchema,
  _401Response,
  _403Response,
  _404Response,
  _409Response,
  _422Response,
  _400JsonResponse,
  _400ParamsResponse,
  JsonRecordResponseResponse,
  ListReportResponseResponse,
  ReportResponsesResponse,
  ReportResponsesCreateReportResponse,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/reports',
    describeRoute({
      description: 'List reports created by the specified account based on filtered provided.',
      operationId: 'list-reports',
      responses: {
        '200': ListReportResponseResponse,
        '400': _400ParamsResponse,
        '401': _401Response,
      },
      security: [{ basicAuth: [] }],
      summary: 'List reports',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          status: Schema.String,
          date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/reports',
    describeRoute({
      description: 'Request a report on your account activity',
      operationId: 'create-async-report',
      responses: {
        '200': ReportResponsesCreateReportResponse,
        '400': _400JsonResponse,
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
      security: [{ basicAuth: [] }],
      summary: 'Create an asynchronous report',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = SMSSchema
            const M1 = Schema.Struct({ product: Schema.Literal('SMS') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = VOICECALLSchema
            const M1 = Schema.Struct({ product: Schema.Literal('VOICE-CALL') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = INAPPVOICESchema
            const M1 = Schema.Struct({ product: Schema.Literal('IN-APP-VOICE') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = WEBSOCKETCALLSchema
            const M1 = Schema.Struct({ product: Schema.Literal('WEBSOCKET-CALL') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = VERIFYAPISchema
            const M1 = Schema.Struct({ product: Schema.Literal('VERIFY-API') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = NUMBERINSIGHTSchema
            const M1 = Schema.Struct({ product: Schema.Literal('NUMBER-INSIGHT') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = MESSAGESSchema
            const M1 = Schema.Struct({ product: Schema.Literal('MESSAGES') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = CONVERSATIONSSchema
            const M1 = Schema.Struct({ product: Schema.Literal('CONVERSATIONS') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ASRSchema
            const M1 = Schema.Struct({ product: Schema.Literal('ASR') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/records',
    describeRoute({
      description: 'Fetch usage data synchronously',
      operationId: 'get-records',
      responses: {
        '200': JsonRecordResponseResponse,
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['User not authorized to query the requested data'],
                      }),
                    ),
                    instance: Schema.optionalKey(InstanceSchema),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Forbidden'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unprocessable entity',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      instance: Schema.optionalKey(InstanceSchema),
                      invalid_parameters: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['date_end'] }),
                            ),
                            reason: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['Missing required parameter'],
                              }),
                            ),
                          }),
                        ),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Unprocessable entity'] }),
                      ),
                    }).annotate({ description: 'Missing parameter' }),
                    Schema.Struct({
                      instance: Schema.optionalKey(InstanceSchema),
                      invalid_parameters: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['product'] }),
                            ),
                            reason: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: [
                                  'Could not resolve product name. Please use one of the following values [IN-APP-VOICE, MESSAGES, NUMBER-INSIGHT, SMS, VERIFY-API, VERIFY-SDK, VOICE-CALL, WEBSOCKET-CALL, ASR]',
                                ],
                              }),
                            ),
                          }),
                        ),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Unprocessable entity'] }),
                      ),
                    }).annotate({ description: 'Invalid Product' }),
                    Schema.Struct({
                      detail: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
                            'When using message_id, the following parameters are not supported: [date_start, date_end]',
                          ],
                        }),
                      ),
                      instance: Schema.optionalKey(InstanceSchema),
                      title: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Invalid filter'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
                            'https://developer.nexmo.com/api-errors/reports#invalid-filter',
                          ],
                        }),
                      ),
                    }).annotate({ description: 'Invalid filter' }),
                  ]),
                ),
              ),
            },
          },
          description: 'Unprocessable entity',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Load records synchronously',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          product: Schema.Literals([
            'SMS',
            'VOICE-CALL',
            'VOICE-FAILED',
            'IN-APP-VOICE',
            'WEBSOCKET-CALL',
            'VERIFY-API',
            'NUMBER-INSIGHT',
            'MESSAGES',
            'ASR',
            'CONVERSATIONS',
            'REPORTS-USAGE',
          ]),
          direction: Schema.optionalKey(Schema.Literals(['inbound', 'outbound'])),
          id: Schema.optionalKey(Schema.String),
          date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          include_message: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([true, false])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          show_concatenated: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([true, false])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          status: Schema.optionalKey(
            Schema.Literals([
              'delivered',
              'expired',
              'failed',
              'rejected',
              'accepted',
              'buffered',
              'unknown',
              'deleted',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/:report_id',
    describeRoute({
      description: 'Retrieve status and metadata about a requested report.',
      operationId: 'get-report',
      responses: { '200': ReportResponsesResponse, '401': _401Response, '404': _404Response },
      security: [{ basicAuth: [] }],
      summary: 'Get status of report',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_id: Schema.String.annotate({
            jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/reports/:report_id',
    describeRoute({
      description: 'Cancel the execution of a pending or processing report.',
      operationId: 'cancel-report',
      responses: {
        '200': ReportResponsesResponse,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
      },
      security: [{ basicAuth: [] }],
      summary: 'Cancel the execution of a report',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_id: Schema.String.annotate({
            jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
