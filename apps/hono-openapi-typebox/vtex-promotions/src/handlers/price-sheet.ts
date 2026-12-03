import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PricebycontextRequestSchema, SavepriceRequestSchema } from '../components'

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

export const priceSheetHandler = new Hono()
  .post(
    '/price-sheet',
    describeRoute({
      deprecated: false,
      description:
        'Save price. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'Saveprice',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Save Price',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ an: Type.String({ examples: ['{{accountName}}'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(SavepriceRequestSchema, { description: '' }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/all/:page/:pageSize',
    describeRoute({
      deprecated: false,
      description:
        'Get all paged prices. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'Getallpaged',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Get all paged prices',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ page: Type.String(), pageSize: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ an: Type.String({ examples: ['{{accountName}}'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price-sheet/context',
    describeRoute({
      deprecated: false,
      description:
        'Get price by context. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'Pricebycontext',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Get Price by context',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ an: Type.String({ examples: ['{{accountName}}'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PricebycontextRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/:skuId',
    describeRoute({
      deprecated: false,
      description:
        'Price by SKU ID              \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://developers.vtex.com/docs/api-reference/pricing-api)',
      operationId: 'PricebyskuId',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Get Price by SKU ID',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ skuId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ an: Type.String({ examples: ['{{accountName}}'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/price-sheet/:skuId',
    describeRoute({
      deprecated: false,
      description:
        'Delete all prices from an SKU. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'DeletebyskuId',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'exampleParameterValue' } },
        },
      ],
      summary: 'Delete Price by SKU Id',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ skuId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ an: Type.String({ examples: ['{{accountName}}'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/:skuId/:tradePolicy',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve price by SKU ID and Trade Policy. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'PricebyskuIdandtradePolicy',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Get Price by SKU ID and Trade Policy',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ skuId: Type.String(), tradePolicy: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ an: Type.String({ examples: ['{{accountName}}'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
