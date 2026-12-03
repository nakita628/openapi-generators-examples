import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateDistributionLinksSchema,
  DistributionsResponseSchema,
  RetrieveDistributionLinksResponseSchema,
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

export const distributionsHandler = new Hono()
  .get(
    '/distributions',
    describeRoute({
      description: 'Gets all distributions for a given survey',
      operationId: 'GetDistributions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DistributionsResponseSchema)),
            },
          },
          description: 'Distributions',
          headers: {},
        },
      },
      summary: 'Get distributions for survey',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ surveyId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/distributions',
    describeRoute({
      description: 'Geneates links for individual distribution',
      operationId: 'GenerateDistributionLinks',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Generate distribution links',
    }),
    validator('json', toStandardSchemaV1(CreateDistributionLinksSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/distributions/:DistributionId/links',
    describeRoute({
      description: 'Retrieves all the individual links for a given distribution',
      operationId: 'Retrievedistributionlinks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetrieveDistributionLinksResponseSchema)),
            },
          },
          description: 'Generated list of links',
          headers: {},
        },
      },
      summary: 'Retrieve distribution links',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ DistributionId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ surveyId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
