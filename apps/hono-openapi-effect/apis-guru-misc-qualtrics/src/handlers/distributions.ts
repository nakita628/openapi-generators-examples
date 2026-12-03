import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateDistributionLinksSchema,
  DistributionsResponseSchema,
  RetrieveDistributionLinksResponseSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(DistributionsResponseSchema)),
            },
          },
          description: 'Distributions',
          headers: {},
        },
      },
      summary: 'Get distributions for survey',
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ surveyId: Schema.String }))),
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
    validator('json', Schema.toStandardSchemaV1(CreateDistributionLinksSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(RetrieveDistributionLinksResponseSchema)),
            },
          },
          description: 'Generated list of links',
          headers: {},
        },
      },
      summary: 'Retrieve distribution links',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ DistributionId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ surveyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
