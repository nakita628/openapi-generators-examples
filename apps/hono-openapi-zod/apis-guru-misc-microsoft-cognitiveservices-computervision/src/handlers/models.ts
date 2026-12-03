import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ComputerVisionErrorSchema,
  DomainModelResultsSchema,
  ImageUrlSchema,
  ListModelsResultSchema,
} from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    describeRoute({
      description:
        'This operation returns the list of domain-specific models that are supported by the Computer Vision API. Currently, the API supports following domain-specific models: celebrity recognizer, landmark recognizer.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      operationId: 'ListModels',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful ListModels request': {
                  $ref: '#/components/examples/Successful_ListModels_request',
                },
              },
              schema: resolver(ListModelsResultSchema),
            },
          },
          description: 'List of available domain models.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ComputerVisionErrorSchema) } },
          description: 'Error response.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model/analyze',
    describeRoute({
      description:
        'This operation recognizes content within an image by applying a domain-specific model. The list of domain-specific models that are supported by the Computer Vision API can be retrieved using the /models GET request. Currently, the API provides following domain-specific models: celebrities, landmarks.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON.\r\nIf the request failed, the response will contain an error code and a message to help understand what went wrong.',
      operationId: 'AnalyzeImageByDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful AnalyzeImageByDomain request': {
                  $ref: '#/components/examples/Successful_AnalyzeImageByDomain_request',
                },
              },
              schema: resolver(DomainModelResultsSchema),
            },
          },
          description: 'Analysis result based on the domain model.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ComputerVisionErrorSchema) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ model: z.string() })),
    validator(
      'query',
      z.object({ language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional() }),
    ),
    validator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
