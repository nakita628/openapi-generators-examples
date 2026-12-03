import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                '@context': JsonLdContextSchema.exactOptional(),
                glossary: z
                  .array(
                    z.object({
                      term: z
                        .string()
                        .meta({ description: 'The term being defined' })
                        .exactOptional(),
                      definition: z
                        .string()
                        .meta({ description: 'A definition for the term' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'A list of glossary terms' })
                  .exactOptional(),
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
