import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const countryHandler = new Hono()
  .get(
    '/:country',
    describeRoute({
      description: 'Fetches all regions present in Tanzania and then return a response as json',
      operationId: 'Tanzania-regions',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Returns all regions present in Tanzania',
      tags: ['Tanzania regions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region',
    describeRoute({
      description: 'Returns a post code and all districts in a specified region',
      operationId: 'Districts-in-a-region',
      responses: {
        '200': { description: 'Successful response' },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Returns all districts in region',
      tags: ['Districts in region'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ country: Type.String(), region: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district',
    describeRoute({
      description: 'Returns all wards in a  specified district and district postcode',
      operationId: 'Wards-in-a-district',
      responses: {
        '200': { description: 'Successful response' },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Returns all wards in a district',
      tags: ['Wards in a district'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ country: Type.String(), region: Type.String(), district: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward',
    describeRoute({
      description: 'Returns all streets in a specified ward and ward postcode',
      operationId: 'streets-in-a-ward',
      responses: {
        '200': { description: 'Successful response' },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Returns all streets in a ward',
      tags: ['Streets in a ward'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          country: Type.String(),
          region: Type.String(),
          district: Type.String(),
          ward: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward/:street',
    describeRoute({
      description: 'Returns all neighborhood in a specified street',
      operationId: 'neighborhood-in-a-street-',
      responses: {
        '200': { description: 'Successful response' },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Returns all neighborhood in a street',
      tags: ['neighborhood in a street'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          country: Type.String(),
          region: Type.String(),
          district: Type.String(),
          ward: Type.String(),
          street: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
