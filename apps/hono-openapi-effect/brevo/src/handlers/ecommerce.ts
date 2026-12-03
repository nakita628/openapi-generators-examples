import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorModelSchema, ConversionSourceMetricsSchema, ErrorModelResponse } from '../components'

export const ecommerceHandler = new Hono()
  .post(
    '/ecommerce/activate',
    describeRoute({
      description: 'Getting access to Brevo eCommerce.',
      responses: {
        '200': { description: 'eCommerce activation is in process, please wait for 5 minutes.' },
        '401': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Activate the eCommerce app',
      tags: ['Ecommerce'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/metrics',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(ConversionSourceMetricsSchema).annotate({
                      description: 'List of conversion attribution metrics',
                      jsonSchemaExamples: [
                        [
                          {
                            averageBasket: 3,
                            conversionSource: 'email_campaign',
                            id: 'sale01',
                            ordersCount: 300,
                            revenue: 900,
                          },
                          {
                            averageBasket: 4,
                            conversionSource: 'email_campaign',
                            id: 'sale02',
                            ordersCount: 200,
                            revenue: 800,
                          },
                        ],
                      ],
                    }),
                    totals: Schema.Struct({
                      averageBasket: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                      ordersCount: Schema.Number,
                      revenue: Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    }).annotate({
                      description: 'Attribution list aggregated totals',
                      jsonSchemaExamples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get attribution metrics for one or more Brevo campaigns or workflows',
      description:
        'Retrieve aggregated ecommerce attribution metrics for one or more Brevo email campaigns, SMS campaigns, or automation workflows. You can optionally filter by a date range using `periodFrom` and `periodTo` in RFC3339 format. The response includes per-source metrics (orders count, revenue, and average basket) as well as aggregated totals across all requested sources.',
      tags: ['Ecommerce'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          periodFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-01-02T00:00:00Z'] }),
          ),
          periodTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-01-03T00:00:00Z'] }),
          ),
          'emailCampaignId[]': Schema.optionalKey(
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
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['sale'] })),
              ),
            ),
          ),
          'smsCampaignId[]': Schema.optionalKey(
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
          'automationWorkflowEmailId[]': Schema.optionalKey(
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
          'automationWorkflowSmsId[]': Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ConversionSourceMetricsSchema
                    const M1 = Schema.Struct({ newCustomersCount: Schema.Number })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get detailed attribution metrics for a single Brevo campaign or workflow',
      description:
        'Retrieve detailed attribution metrics for a single Brevo campaign or automation workflow, identified by its conversion source type and ID. The response includes orders count, revenue, average basket value, and the number of new customers attributed to that specific campaign or workflow.',
      tags: ['Ecommerce'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversionSource: Schema.Literals([
            'email_campaign',
            'sms_campaign',
            'automation_workflow_email',
            'automation_workflow_sms',
          ]),
          conversionSourceId: Schema.String.annotate({ jsonSchemaExamples: ['sale'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    products: Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
                        imageUrl: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'http://mydomain.com/product-absoulte-url/img.jpeg',
                            ],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Milky Way Galaxy'] }),
                        ),
                        ordersCount: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [200],
                          }),
                        ),
                        price: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ jsonSchemaExamples: [1000] }),
                        ),
                        revenue: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({ jsonSchemaExamples: [999.99] }),
                        ),
                        sku: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['sku-1'] }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'https://mydomain.com/products/alpina-panoma-classic',
                            ],
                          }),
                        ),
                      }),
                    ).annotate({ description: 'List of attributed products' }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get attributed product sales for a single Brevo campaign or workflow',
      description:
        'Retrieve the list of products whose sales have been attributed to a specific Brevo campaign or automation workflow. Each product entry includes its ID, name, SKU, image URL, product URL, price, revenue, and orders count. The conversion source type must be one of `email_campaign`, `sms_campaign`, `automation_workflow_email`, or `automation_workflow_sms`.',
      tags: ['Ecommerce'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversionSource: Schema.Literals([
            'email_campaign',
            'sms_campaign',
            'automation_workflow_email',
            'automation_workflow_sms',
          ]),
          conversionSourceId: Schema.String.annotate({ jsonSchemaExamples: ['sale'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/config/displayCurrency',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.String.annotate({
                      description: 'ISO 4217 compliant display currency code',
                      jsonSchemaExamples: ['EUR'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Permission denied. eCommerce is not activated.',
        },
      },
      summary: 'Get the ISO 4217 compliant display currency code for your Brevo account',
      description:
        'Retrieve the ISO 4217 display currency code currently configured for your Brevo ecommerce account. This currency is used to display monetary values across the ecommerce dashboard and reports. Returns a `403` error if ecommerce is not activated on the account.',
      tags: ['Ecommerce'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ecommerce/config/displayCurrency',
    describeRoute({
      operationId: 'setConfigDisplayCurrency',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.String.annotate({
                      description: 'ISO 4217 compliant display currency code',
                      jsonSchemaExamples: ['EUR'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Permission denied. eCommerce is not activated.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Invalid ISO 4217 currency code.',
        },
      },
      summary: 'Set the ISO 4217 compliant display currency code for your Brevo account',
      description:
        'Set or update the ISO 4217 display currency code for your Brevo ecommerce account. This currency determines how monetary values are displayed in the ecommerce dashboard and reports. The provided currency code must be a valid ISO 4217 code; invalid codes result in a `422` error. Returns a `403` error if ecommerce is not activated on the account.',
      tags: ['Ecommerce'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description: 'ISO 4217 compliant display currency code',
            jsonSchemaExamples: ['EUR'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
