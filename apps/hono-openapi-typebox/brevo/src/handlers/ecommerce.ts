import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, ConversionSourceMetricsSchema, ErrorModelResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(ConversionSourceMetricsSchema, {
                      description: 'List of conversion attribution metrics',
                      examples: [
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
                    totals: Type.Object(
                      {
                        averageBasket: Type.Number(),
                        ordersCount: Type.Number(),
                        revenue: Type.Number(),
                      },
                      {
                        description: 'Attribution list aggregated totals',
                        examples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }],
                      },
                    ),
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
      toStandardSchemaV1(
        Type.Object({
          periodFrom: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2022-01-02T00:00:00Z'] }),
          ),
          periodTo: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2022-01-03T00:00:00Z'] }),
          ),
          'emailCampaignId[]': Type.Optional(Type.Array(Type.String({ examples: ['sale'] }))),
          'smsCampaignId[]': Type.Optional(Type.Array(Type.String())),
          'automationWorkflowEmailId[]': Type.Optional(Type.Array(Type.String())),
          'automationWorkflowSmsId[]': Type.Optional(Type.Array(Type.String())),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ConversionSourceMetricsSchema,
                    Type.Object({ newCustomersCount: Type.Number() }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          conversionSource: Type.Union([
            Type.Literal('email_campaign'),
            Type.Literal('sms_campaign'),
            Type.Literal('automation_workflow_email'),
            Type.Literal('automation_workflow_sms'),
          ]),
          conversionSourceId: Type.String({ examples: ['sale'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    products: Type.Array(
                      Type.Object({
                        id: Type.String({ examples: ['1'] }),
                        imageUrl: Type.Optional(
                          Type.String({
                            examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
                          }),
                        ),
                        name: Type.Optional(Type.String({ examples: ['Milky Way Galaxy'] })),
                        ordersCount: Type.Optional(Type.Integer({ examples: [200] })),
                        price: Type.Optional(Type.Number({ examples: [1000] })),
                        revenue: Type.Optional(Type.Number({ examples: [999.99] })),
                        sku: Type.Optional(Type.String({ examples: ['sku-1'] })),
                        url: Type.Optional(
                          Type.String({
                            examples: ['https://mydomain.com/products/alpina-panoma-classic'],
                          }),
                        ),
                      }),
                      { description: 'List of attributed products' },
                    ),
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
      toStandardSchemaV1(
        Type.Object({
          conversionSource: Type.Union([
            Type.Literal('email_campaign'),
            Type.Literal('sms_campaign'),
            Type.Literal('automation_workflow_email'),
            Type.Literal('automation_workflow_sms'),
          ]),
          conversionSourceId: Type.String({ examples: ['sale'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.String({
                      description: 'ISO 4217 compliant display currency code',
                      examples: ['EUR'],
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.String({
                      description: 'ISO 4217 compliant display currency code',
                      examples: ['EUR'],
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Permission denied. eCommerce is not activated.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          code: Type.String({
            description: 'ISO 4217 compliant display currency code',
            examples: ['EUR'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
