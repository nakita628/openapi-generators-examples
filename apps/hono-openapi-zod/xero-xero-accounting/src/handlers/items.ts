import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  HistoryRecordsSchema,
  ItemsSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const itemsHandler = new Hono()
  .get(
    '/Items',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getItems',
      summary: 'Retrieves items',
      responses: {
        '200': {
          description: 'Success - return response of type Items array with all Item',
          content: {
            'application/json': {
              schema: resolver(ItemsSchema),
              example: {
                Id: '8487e8d7-5fb3-4f02-b949-dec8f1e38182',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552331874897)/',
                Items: [
                  {
                    ItemID: 'c8c54d65-f3f2-452d-926e-bf450b12fb07',
                    Code: '123',
                    Description: 'Guitars Fender Strat',
                    UpdatedDateUTC: '/Date(1551981476267+0000)/',
                    PurchaseDetails: {},
                    SalesDetails: { UnitPrice: 5000, AccountCode: '200', TaxType: 'OUTPUT2' },
                    Name: 'Guitars',
                    IsTrackedAsInventory: false,
                    IsSold: true,
                    IsPurchased: false,
                  },
                  {
                    ItemID: 'a4544d51-48f6-441f-a623-99ecbced6ab7',
                    Code: 'abc65591',
                    Description: 'Barfoo',
                    UpdatedDateUTC: '/Date(1552331873580+0000)/',
                    PurchaseDetails: {},
                    SalesDetails: {},
                    Name: 'Hello11350',
                    IsTrackedAsInventory: false,
                    IsSold: true,
                    IsPurchased: true,
                  },
                  {
                    ItemID: '5a70a272-a481-4bcf-a8ca-efffd923ab48',
                    Code: 'fg78Ac',
                    Description: 'Fender Stratocaster Sunburst',
                    PurchaseDescription: 'Fender Stratocaster Sunburst',
                    UpdatedDateUTC: '/Date(1552331874000+0000)/',
                    PurchaseDetails: { UnitPrice: 1500, COGSAccountCode: '500', TaxType: '' },
                    SalesDetails: { UnitPrice: 5000, AccountCode: '200', TaxType: 'OUTPUT2' },
                    Name: 'Fender Stratocaster',
                    IsTrackedAsInventory: true,
                    InventoryAssetAccountCode: '140',
                    TotalCostPool: 0,
                    QuantityOnHand: 0,
                    QuantityAvailable: 0,
                    QuantityOnBackOrder: 0,
                    IsSold: true,
                    IsPurchased: true,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Items',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'createItems',
      summary: 'Creates one or more items',
      responses: {
        '200': {
          description: 'Success - return response of type Items array with newly created Item',
          content: {
            'application/json': {
              schema: resolver(ItemsSchema),
              example: {
                Id: 'ae7ef7c8-9024-4d42-8d59-5f26ed3f508b',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552331871904)/',
                Items: [
                  {
                    ItemID: 'a4544d51-48f6-441f-a623-99ecbced6ab7',
                    Code: 'abc65591',
                    Description: 'foobar',
                    UpdatedDateUTC: '/Date(1552331871707)/',
                    PurchaseDetails: {},
                    SalesDetails: {},
                    Name: 'Hello11350',
                    IsTrackedAsInventory: false,
                    IsSold: true,
                    IsPurchased: true,
                    ValidationErrors: [
                      { Message: "Price List Item with Code ''abc'' already exists" },
                    ],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    validator('json', ItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'updateOrCreateItems',
      summary: 'Updates or creates one or more items',
      responses: {
        '200': {
          description: 'Success - return response of type Items array with newly created Item',
          content: {
            'application/json': {
              schema: resolver(ItemsSchema),
              example: {
                Id: 'ae7ef7c8-9024-4d42-8d59-5f26ed3f508b',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552331871904)/',
                Items: [
                  {
                    ItemID: 'a4544d51-48f6-441f-a623-99ecbced6ab7',
                    Code: 'abc65591',
                    Description: 'foobar',
                    UpdatedDateUTC: '/Date(1552331871707)/',
                    PurchaseDetails: {},
                    SalesDetails: {},
                    Name: 'Hello11350',
                    IsTrackedAsInventory: false,
                    IsSold: true,
                    IsPurchased: true,
                    ValidationErrors: [
                      { Message: "Price List Item with Code ''abc'' already exists" },
                    ],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    validator('json', ItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:ItemID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getItem',
      summary: 'Retrieves a specific item using a unique item Id',
      responses: {
        '200': {
          description: 'Success - return response of type Items array with specified Item',
          content: {
            'application/json': {
              schema: resolver(ItemsSchema),
              example: {
                Id: '0bbd8a92-9ba7-4711-8040-8d6a609ca7e8',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552333420160)/',
                Items: [
                  {
                    ItemID: 'c8c54d65-f3f2-452d-926e-bf450b12fb07',
                    Code: '123',
                    Description: 'Guitars Fender Strat',
                    PurchaseDescription: 'Brand new Fender Strats',
                    UpdatedDateUTC: '/Date(1552333309387+0000)/',
                    PurchaseDetails: { UnitPrice: 2500, COGSAccountCode: '310', TaxType: 'INPUT2' },
                    SalesDetails: { UnitPrice: 5000, AccountCode: '200', TaxType: 'OUTPUT2' },
                    Name: 'Guitars',
                    IsTrackedAsInventory: true,
                    InventoryAssetAccountCode: '630',
                    TotalCostPool: 25000,
                    QuantityOnHand: 10,
                    QuantityAvailable: 10,
                    QuantityOnBackOrder: 0,
                    IsSold: true,
                    IsPurchased: true,
                    ValidationErrors: [],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ ItemID: z.uuid() })),
    validator(
      'query',
      z.object({
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:ItemID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'updateItem',
      summary: 'Updates a specific item',
      responses: {
        '200': {
          description: 'Success - return response of type Items array with updated Item',
          content: {
            'application/json': {
              schema: resolver(ItemsSchema),
              example: {
                Id: '24feb629-6b14-499e-9aa1-fc2c596c0280',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552332558975)/',
                Items: [
                  {
                    ItemID: 'a7e87086-e0ae-4df2-83d7-e26e9a6b7786',
                    Code: 'abc38306',
                    Description: 'Hello Xero',
                    UpdatedDateUTC: '/Date(1552332558924)/',
                    PurchaseDetails: {},
                    SalesDetails: {},
                    Name: 'Hello8746',
                    IsTrackedAsInventory: false,
                    IsSold: true,
                    IsPurchased: true,
                    ValidationErrors: [],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator('param', z.object({ ItemID: z.uuid() })),
    validator(
      'query',
      z.object({
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    validator('json', ItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items/:ItemID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'deleteItem',
      summary: 'Deletes a specific item',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator('param', z.object({ ItemID: z.uuid() })),
    validator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:ItemID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getItemHistory',
      summary: 'Retrieves history for a specific item',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator('param', z.object({ ItemID: z.uuid() })),
    validator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Items/:ItemID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'createItemHistory',
      summary: 'Creates a history record for a specific item',
      responses: { '200': HistoryRecordCreatedResponse },
    }),
    validator('param', z.object({ ItemID: z.uuid() })),
    validator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    validator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
