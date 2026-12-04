import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const reportHandler = new Hono()
  .get(
    '/report/reportStatus/:reportId',
    describeRoute({
      deprecated: false,
      description: "Retrieves the Subscription's report status, filtering by its reportId.",
      operationId: 'GetreportstatusbyID',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get report status by ID',
      tags: ['Report'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reportId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsByDate',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a report with the subscriptions created at the date interval requested',
      operationId: 'Requestreportbydate',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve Subscription report by date',
      tags: ['Report'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          beginDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [20190101] }),
          endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [20190701] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsByStatus',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves Subscriptions' reports, filtering by status. The report will be sent by email, to the address inserted in the API's path.",
      operationId: 'RequestreportbyStatus',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve Subscription report by Status',
      tags: ['Report'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          status: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsOrderByDate',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a report regarding the Subscriptions created during the date interval of orders.',
      operationId: 'Requestreportbyorderdate',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve Subscription report by order date',
      tags: ['Report'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          beginDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [20190101] }),
          endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [20190701] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsScheduled',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a report regarding the Subscriptions scheduled to execute at the date interval requested',
      operationId: 'Requestreportbyschedule',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve Subscription report by schedule',
      tags: ['Report'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          beginDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [20190101] }),
          endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [20190701] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/subscriptionsUpdated',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves a report regarding Subscriptions updated in the date interval chosen. The report will be sent by email, to the address inserted in the API's path.",
      operationId: 'Requestreportbyupdate',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Request report by update',
      tags: ['Report'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
          beginDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [20190101] }),
          endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [20190701] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
