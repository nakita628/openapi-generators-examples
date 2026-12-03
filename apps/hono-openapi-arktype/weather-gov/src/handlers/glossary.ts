import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { JsonLdContextSchema, ErrorResponse } from '../components'

export const glossaryHandler = new Hono().get(
  '/glossary',
  describeRoute({
    description: 'Returns glossary terms',
    operationId: 'glossary',
    responses: {
      '200': {
        description: 'A set of glossary terms',
        headers: {
          'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
          'X-Request-Id': { $ref: '#/components/headers/RequestId' },
          'X-Server-Id': { $ref: '#/components/headers/ServerId' },
        },
        content: {
          'application/ld+json': {
            schema: resolver(
              type({
                '@context?': JsonLdContextSchema,
                'glossary?': type(
                  type({
                    'term?': type('string').describe('The term being defined'),
                    'definition?': type('string').describe('A definition for the term'),
                  }),
                )
                  .array()
                  .describe('A list of glossary terms'),
              }),
            ),
          },
        },
      },
      default: ErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
