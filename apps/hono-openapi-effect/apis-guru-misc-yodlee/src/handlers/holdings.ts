import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  HoldingAssetClassificationListResponseSchema,
  HoldingResponseSchema,
  HoldingSecuritiesResponseSchema,
  HoldingTypeListResponseSchema,
  YodleeErrorSchema,
} from '../components'

export const holdingsHandler = new Hono()
  .get(
    '/holdings',
    describeRoute({
      deprecated: false,
      description:
        'The get holdings service is used to get the list of holdings of a user.<br>Supported holding types can be employeeStockOption, moneyMarketFund, bond, etc. and is obtained using get holding type list service. <br>Asset classifications for the holdings need to be requested through the "include" parameter.<br>Asset classification information for holdings are not available by default, as it is a premium feature.<br>',
      operationId: 'getHoldings',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(Schema.toStandardSchemaV1(HoldingResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(Schema.toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y800 : Invalid value for accountId<br>Y800 : Invalid value for providerAccountId<br>Y800 : Invalid value for include<br>Y800 : Invalid value for classificationType<br>Y800 : Invalid value for classificationValue<br>Y800 : Invalid value for include<br>Y400 : classificationType mismatch<br>Y400 : classificationValue mismatch<br>Y824 : The maximum number of accountIds permitted is 100',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Holdings',
      tags: ['Holdings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          'assetClassification.classificationType': Schema.optionalKey(Schema.String),
          classificationValue: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          providerAccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/holdings/assetClassificationList',
    describeRoute({
      deprecated: false,
      description:
        'The get asset classifications list service is used to get the supported asset classifications. <br>The response includes different classification types like assetClass, country, sector, style, etc. and the values corresponding to each type.<br>',
      operationId: 'getAssetClassificationList',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(
                Schema.toStandardSchemaV1(HoldingAssetClassificationListResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Asset Classification List',
      tags: ['Holdings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/holdings/holdingTypeList',
    describeRoute({
      deprecated: false,
      description:
        'The get holding types list service is used to get the supported holding types.<br>The response includes different holding types such as future, moneyMarketFund, stock, etc. and it returns the supported holding types <br>',
      operationId: 'getHoldingTypeList',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(Schema.toStandardSchemaV1(HoldingTypeListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Holding Type List',
      tags: ['Holdings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/holdings/securities',
    describeRoute({
      deprecated: false,
      description:
        'The get security details service is used to get all the security information for the holdings<br>',
      operationId: 'getSecurities',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(Schema.toStandardSchemaV1(HoldingSecuritiesResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(Schema.toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y800 : Invalid value for holdingId<br>Y824 : The maximum number of holdingIds permitted is 100',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Security Details',
      tags: ['Holdings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ holdingId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
