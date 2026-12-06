import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssetsSchema, AssetSchema, AssetStatusQueryParamSchema } from '../components'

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
              schema: resolver(toStandardSchemaV1(AssetsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          status: AssetStatusQueryParamSchema,
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ examples: ['5'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orderBy: Type.Optional(
            Type.Union(
              [
                Type.Literal('AssetType'),
                Type.Literal('AssetName'),
                Type.Literal('AssetNumber'),
                Type.Literal('PurchaseDate'),
                Type.Literal('PurchasePrice'),
                Type.Literal('DisposalDate'),
                Type.Literal('DisposalPrice'),
              ],
              { examples: ['AssetName'] },
            ),
          ),
          sortDirection: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['ASC'] }),
          ),
          filterBy: Type.Optional(Type.String({ examples: ['Company Car'] })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(AssetSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AssetSchema)),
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
              schema: resolver(toStandardSchemaV1(AssetSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['00000000-0000-0000-0000-000000000000'] }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
