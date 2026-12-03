import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CurrencyHistoryDTOSchema,
  DictionaryEntitySchema,
  ManyValuesPerTypeDTOSchema,
} from '../components'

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

export const dictionariesHandler = new Hono()
  .get(
    '/dictionaries/active',
    describeRoute({
      description: 'Returns active dictionary entities for all types.',
      operationId: 'getActive',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/dictionaries/map-active.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ManyValuesPerTypeDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns active dictionary entities for all types.',
      tags: ['Dictionaries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/all',
    describeRoute({
      description:
        '<div>\n  <p>\n    XTRF holds many user-defined dictionaries (ie. countries).\n    Each dictionary contains a set of values (ie. Poland or Germany).\n    A default value may be defined for a dictionary.\n  </p>\n  <p>\n    Dictionary values are identified using internal identifier which is constant and unique among other values from the same dictionary.\n    Please note that name used in dictionary values is presented in the locale of the current identity.\n    The same dictionary value can have different names, ie. "Poland" for one user, "Polska" for another one.\n  </p>\n  <p>\n    Possible dictionary types with short explanation:\n    <ul>\n      <li>calculationUnit - predefined values of how to calculate the volume of work into the price</li>\n      <li>category - labels to organize data on the platform</li>\n      <li>country - list of countries used on the platform</li>\n      <li>currency - currencies used in financial operations in the system</li>\n      <li>industry - industry sectors which clients specialize in</li>\n      <li>jobType - services offered by a company used in customized workflows</li>\n      <li>language - list of languages and its values used on the platform</li>\n      <li>leadSource - lead/recruitment places where new clients and vendors may be found</li>\n      <li>personDepartment - departments in which contact person may be assigned to</li>\n      <li>personPosition - positions in which user may be associated with</li>\n      <li>province - states and provinces used in various documents on the platform</li>\n      <li>specialization - list of specific qualifications required to perform a specific job in the task, for ex. medical, military</li>\n    </ul>\n  </p>\n</div>',
      operationId: 'getAll_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/dictionaries/map-all.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ManyValuesPerTypeDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns dictionary entities for all types. Both active and not active ones.',
      tags: ['Dictionaries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/currency/:isoCode/exchangeRate',
    describeRoute({
      description: 'Returns currency exchange rates.',
      operationId: 'getByIsoCode',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/dictionaries/currency/getByIsoCode.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CurrencyHistoryDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns currency exchange rates.',
      tags: ['Currency exchange rates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ isoCode: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dictionaries/currency/:isoCode/exchangeRate',
    describeRoute({
      description: 'Adding currency exchange rates via API',
      operationId: 'createExchangeRate',
      responses: { '204': { description: 'Success' } },
      summary: 'Adding currency exchange rates.',
      tags: ['Currency exchange rates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ isoCode: Type.String() }))),
    validator('json', toStandardSchemaV1(CurrencyHistoryDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/active',
    describeRoute({
      description: 'Returns active values from a given dictionary.',
      operationId: 'getActiveByType',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/dictionaries/currency-active-v1.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(DictionaryEntitySchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns active values from a given dictionary.',
      tags: ['Dictionaries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ nameEquals: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/all',
    describeRoute({
      description: 'Returns all values (both active and not active) from a given dictionary.',
      operationId: 'getAllByType',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/dictionaries/currency-all-v1.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(DictionaryEntitySchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all values (both active and not active) from a given dictionary.',
      tags: ['Dictionaries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ nameEquals: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/:id',
    describeRoute({
      description: 'Returns specific value from a given dictionary.',
      operationId: 'getByTypeAndId',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/dictionaries/currency-v1.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(DictionaryEntitySchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns specific value from a given dictionary.',
      tags: ['Dictionaries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          type: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
