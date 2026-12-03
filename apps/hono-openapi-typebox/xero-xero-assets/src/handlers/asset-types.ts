import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssetTypeSchema } from '../components'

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

export const assetTypesHandler = new Hono()
  .get(
    '/AssetTypes',
    describeRoute({
      security: [{ OAuth2: ['assets', 'assets.read'] }],
      tags: ['Asset'],
      summary: 'searches fixed asset types',
      operationId: 'getAssetTypes',
      description:
        'By passing in the appropriate options, you can search for available fixed asset types in the system',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssetTypeSchema))),
              example: [
                {
                  assetTypeId: '710255c6-d2ed-4463-b992-06c8685add5e',
                  assetTypeName: 'Computer Equipment',
                  fixedAssetAccountId: '37c35de7-8df0-44bf-8e7c-f1f67cf6a278',
                  depreciationExpenseAccountId: '0fbd1820-9dd0-454a-9515-6ec076a84cf7',
                  accumulatedDepreciationAccountId: '512eac06-6894-47cd-b421-673b4ca2693a',
                  bookDepreciationSetting: {
                    depreciableObjectId: '710255c6-d2ed-4463-b992-06c8685add5e',
                    depreciableObjectType: 'AssetType',
                    bookEffectiveDateOfChangeId: '39b9c2e9-62b1-4efc-ab75-fa9152ffaa5f',
                    depreciationMethod: 'StraightLine',
                    averagingMethod: 'FullMonth',
                    depreciationRate: 25,
                    depreciationCalculationMethod: 'None',
                  },
                  taxDepreciationSettings: [],
                  locks: 0,
                  lockPrivateUseAccount: false,
                },
                {
                  assetTypeId: '1a398a67-9d9d-4783-8689-14a8efce89d9',
                  assetTypeName: 'Machinery97704',
                  fixedAssetAccountId: '5c93f577-c48f-44cd-8593-01489e319c2b',
                  depreciationExpenseAccountId: 'adc14376-c960-43f0-b7f3-4063e5098039',
                  accumulatedDepreciationAccountId: '9195cadd-8645-41e6-9f67-7bcd421defe8',
                  bookDepreciationSetting: {
                    depreciableObjectId: '1a398a67-9d9d-4783-8689-14a8efce89d9',
                    depreciableObjectType: 'AssetType',
                    bookEffectiveDateOfChangeId: '6d09a96d-7768-4f28-95e8-c9ac870fe36e',
                    depreciationMethod: 'DiminishingValue100',
                    averagingMethod: 'ActualDays',
                    depreciationRate: 40,
                    depreciationCalculationMethod: 'None',
                  },
                  taxDepreciationSettings: [],
                  locks: 0,
                  lockPrivateUseAccount: false,
                },
              ],
            },
          },
        },
        '400': { description: 'bad input parameter' },
      },
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/AssetTypes',
    describeRoute({
      security: [{ OAuth2: ['assets'] }],
      tags: ['Asset'],
      summary: 'adds a fixed asset type',
      operationId: 'createAssetType',
      description: 'Adds an fixed asset type to the system',
      responses: {
        '200': {
          description: 'results single object -  created fixed type',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetTypeSchema)),
              example: {
                assetTypeId: '85509b5d-308e-420d-9532-b85105058916',
                assetTypeName: 'Machinery11004',
                fixedAssetAccountId: '3d8d063a-c148-4bb8-8b3c-a5e2ad3b1e82',
                depreciationExpenseAccountId: 'd1602f69-f900-4616-8d34-90af393fa368',
                accumulatedDepreciationAccountId: '9195cadd-8645-41e6-9f67-7bcd421defe8',
                bookDepreciationSetting: {
                  depreciableObjectId: '00000000-0000-0000-0000-000000000000',
                  depreciableObjectType: 'None',
                  depreciationMethod: 'DiminishingValue100',
                  averagingMethod: 'ActualDays',
                  depreciationRate: 0.05,
                  depreciationCalculationMethod: 'None',
                },
                locks: 0,
                lockPrivateUseAccount: false,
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
                    fieldName: 'FixedAssetAccountId',
                    valueProvided: '',
                    localisedMessage: 'Fixed Asset Account Id is invalid',
                    type: 'http://common.service.xero.com/errors/validation/field',
                    title: 'Validation Error',
                    detail: 'Fixed Asset Account Id is invalid',
                  },
                  {
                    fieldName: 'DepreciationExpenseAccountId',
                    valueProvided: '',
                    localisedMessage: 'Depreciation Expense Account Id is invalid',
                    type: 'http://common.service.xero.com/errors/validation/field',
                    title: 'Validation Error',
                    detail: 'Depreciation Expense Account Id is invalid',
                  },
                ],
                type: 'http://common.service.xero.com/errors/validation',
                title: 'The resource update failed validation.',
                detail: 'Validation Errors',
              },
            },
          },
        },
        '409': { description: 'a type already exists' },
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
    validator('json', toStandardSchemaV1(AssetTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
