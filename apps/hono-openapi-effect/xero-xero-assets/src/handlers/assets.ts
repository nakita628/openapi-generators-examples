import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { AssetsSchema, AssetSchema, AssetStatusQueryParamSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/Assets',
    describeRoute({
      security: [{ OAuth2: ['assets', 'assets.read'] }],
      tags: ['Asset'],
      summary: 'searches fixed asset',
      operationId: 'getAssets',
      description:
        'By passing in the appropriate options, you can search for available fixed asset in the system',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssetsSchema)),
              example: {
                pagination: {
                  page: 1,
                  pageSize: 10,
                  pageCount: 2,
                  itemCount: 11,
                  links: {
                    first: { href: 'http://asset.favorit.xero.com/v1/assets?status=DRAFT&page=1' },
                    next: { href: 'http://asset.favorit.xero.com/v1/assets?status=DRAFT&page=2' },
                    last: { href: 'http://asset.favorit.xero.com/v1/assets?status=DRAFT&page=2' },
                  },
                },
                items: [
                  {
                    assetId: '68f17094-af97-4f1b-b36b-013b45b6ad3c',
                    assetName: 'Computer47822',
                    assetNumber: '123478074',
                    purchaseDate: '2020-01-01T00:00:00',
                    purchasePrice: 100,
                    disposalPrice: 0,
                    assetStatus: 'Draft',
                    trackingItems: [],
                    bookDepreciationSetting: {
                      depreciableObjectId: '68f17094-af97-4f1b-b36b-013b45b6ad3c',
                      depreciableObjectType: 'Asset',
                      bookEffectiveDateOfChangeId: '5da77739-7f22-4109-b0a0-67480fb89af0',
                      depreciationMethod: 'StraightLine',
                      averagingMethod: 'ActualDays',
                      depreciationRate: 0.5,
                      depreciationCalculationMethod: 'None',
                    },
                    bookDepreciationDetail: {
                      depreciationStartDate: '2020-01-02T00:00:00',
                      priorAccumDepreciationAmount: 0,
                      currentAccumDepreciationAmount: 0,
                      currentCapitalGain: 0,
                      currentGainLoss: 0,
                    },
                    taxDepreciationSettings: [],
                    taxDepreciationDetails: [],
                    canRollback: true,
                    accountingBookValue: 100,
                    taxValues: [],
                    isDeleteEnabledForDate: false,
                  },
                  {
                    assetId: '52ea3adf-f04a-4577-8fd2-43c52a256bd5',
                    assetName: 'Computer4148',
                    assetNumber: '123466620',
                    purchaseDate: '2020-01-01T00:00:00',
                    purchasePrice: 100,
                    disposalPrice: 0,
                    assetStatus: 'Draft',
                    trackingItems: [],
                    bookDepreciationSetting: {
                      depreciableObjectId: '52ea3adf-f04a-4577-8fd2-43c52a256bd5',
                      depreciableObjectType: 'Asset',
                      bookEffectiveDateOfChangeId: 'c0d5280f-28b6-4329-b5b7-36e08c662010',
                      depreciationMethod: 'StraightLine',
                      averagingMethod: 'ActualDays',
                      depreciationRate: 0.5,
                      depreciationCalculationMethod: 'None',
                    },
                    bookDepreciationDetail: {
                      depreciationStartDate: '2020-01-02T00:00:00',
                      priorAccumDepreciationAmount: 0,
                      currentAccumDepreciationAmount: 0,
                      currentCapitalGain: 0,
                      currentGainLoss: 0,
                    },
                    taxDepreciationSettings: [],
                    taxDepreciationDetails: [],
                    canRollback: true,
                    accountingBookValue: 100,
                    taxValues: [],
                    isDeleteEnabledForDate: false,
                  },
                ],
              },
            },
          },
        },
        '400': { description: 'bad input parameter' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: AssetStatusQueryParamSchema,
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
          pageSize: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [5] }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals([
              'AssetType',
              'AssetName',
              'AssetNumber',
              'PurchaseDate',
              'PurchasePrice',
              'DisposalDate',
              'DisposalPrice',
            ]).annotate({ jsonSchemaExamples: ['AssetName'] }),
          ),
          sortDirection: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
          filterBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Company Car'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Assets',
    describeRoute({
      security: [{ OAuth2: ['assets'] }],
      tags: ['Asset'],
      summary: 'adds a fixed asset',
      operationId: 'createAsset',
      description: 'Adds an asset to the system',
      responses: {
        '200': {
          description: 'return single object - create new asset',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssetSchema)),
              example: {
                assetId: '2257c64a-77ca-444c-a5ea-fa9a588c7039',
                assetName: 'Computer74863',
                assetNumber: '123477544',
                purchaseDate: '2020-01-01T00:00:00',
                purchasePrice: 100,
                disposalPrice: 23.23,
                assetStatus: 'Draft',
                trackingItems: [],
                bookDepreciationSetting: {
                  depreciableObjectId: '2257c64a-77ca-444c-a5ea-fa9a588c7039',
                  depreciableObjectType: 'Asset',
                  bookEffectiveDateOfChangeId: 'b58a2ace-1213-4681-9f11-2e30f57b5b8c',
                  depreciationMethod: 'StraightLine',
                  averagingMethod: 'ActualDays',
                  depreciationRate: 0.5,
                  depreciationCalculationMethod: 'None',
                },
                bookDepreciationDetail: {
                  depreciationStartDate: '2020-01-02T00:00:00',
                  priorAccumDepreciationAmount: 0,
                  currentAccumDepreciationAmount: 0,
                  currentCapitalGain: 0,
                  currentGainLoss: 0,
                },
                taxDepreciationSettings: [],
                taxDepreciationDetails: [],
                canRollback: true,
                accountingBookValue: 76.77,
                taxValues: [],
                isDeleteEnabledForDate: true,
              },
            },
          },
        },
        '400': {
          description: 'invalid input, object invalid',
          content: {
            'application/json': {
              example: {
                resourceValidationErrors: [],
                fieldValidationErrors: [
                  {
                    fieldName: 'BookDepreciationSetting.DepreciationRate',
                    valueProvided: '',
                    localisedMessage: "Can''t have both Depreciation Rate and Effective Life",
                    type: 'http://common.service.xero.com/errors/validation/field',
                    title: 'Validation Error',
                    detail: "Can''t have both Depreciation Rate and Effective Life",
                  },
                ],
                type: 'http://common.service.xero.com/errors/validation',
                title: 'The resource update failed validation.',
                detail: 'Validation Errors',
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Assets/:id',
    describeRoute({
      security: [{ OAuth2: ['assets', 'assets.read'] }],
      tags: ['Asset'],
      summary: 'Retrieves fixed asset by id',
      operationId: 'getAssetById',
      description:
        'By passing in the appropriate asset id, you can search for\na specific fixed asset in the system\n',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssetSchema)),
              example: {
                assetId: '68f17094-af97-4f1b-b36b-013b45b6ad3c',
                assetName: 'Computer47822',
                assetNumber: '123478074',
                purchaseDate: '2020-01-01T00:00:00',
                purchasePrice: 100,
                disposalPrice: 23,
                assetStatus: 'Draft',
                trackingItems: [],
                bookDepreciationSetting: {
                  depreciableObjectId: '68f17094-af97-4f1b-b36b-013b45b6ad3c',
                  depreciableObjectType: 'Asset',
                  bookEffectiveDateOfChangeId: '5da77739-7f22-4109-b0a0-67480fb89af0',
                  depreciationMethod: 'StraightLine',
                  averagingMethod: 'ActualDays',
                  depreciationRate: 0.5,
                  depreciationCalculationMethod: 'None',
                },
                bookDepreciationDetail: {
                  depreciationStartDate: '2020-01-02T00:00:00',
                  priorAccumDepreciationAmount: 0,
                  currentAccumDepreciationAmount: 0,
                  currentCapitalGain: 0,
                  currentGainLoss: 0,
                },
                taxDepreciationSettings: [],
                taxDepreciationDetails: [],
                canRollback: true,
                metaData: {
                  bookDepreciationDetailsCanChange: true,
                  taxDepreciationDetailsCanChange: true,
                },
                accountingBookValue: 77,
                taxValues: [],
                isDeleteEnabledForDate: true,
              },
            },
          },
        },
        '400': { description: 'bad input parameter' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
