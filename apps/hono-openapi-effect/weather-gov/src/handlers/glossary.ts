import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  '@context': Schema.optionalKey(JsonLdContextSchema),
                  glossary: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        term: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The term being defined' }),
                        ),
                        definition: Schema.optionalKey(
                          Schema.String.annotate({ description: 'A definition for the term' }),
                        ),
                      }),
                    ).annotate({ description: 'A list of glossary terms' }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      default: ErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
