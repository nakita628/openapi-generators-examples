import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ComputerVisionErrorSchema,
  DomainModelResultsSchema,
  ImageUrlSchema,
  ListModelsResultSchema,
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
              schema: resolver(toStandardSchemaV1(ListModelsResultSchema)),
            },
          },
          description: 'List of available domain models.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ComputerVisionErrorSchema)) },
          },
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
              schema: resolver(toStandardSchemaV1(DomainModelResultsSchema)),
            },
          },
          description: 'Analysis result based on the domain model.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ComputerVisionErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ model: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(
            Type.Union(
              [
                Type.Literal('en'),
                Type.Literal('es'),
                Type.Literal('ja'),
                Type.Literal('pt'),
                Type.Literal('zh'),
              ],
              { default: 'en' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ImageUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
