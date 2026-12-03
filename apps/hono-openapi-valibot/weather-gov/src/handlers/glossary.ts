import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  '@context': JsonLdContextSchema,
                  glossary: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          term: v.pipe(v.string(), v.description('The term being defined')),
                          definition: v.pipe(
                            v.string(),
                            v.description('A definition for the term'),
                          ),
                        }),
                      ),
                    ),
                    v.description('A list of glossary terms'),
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
