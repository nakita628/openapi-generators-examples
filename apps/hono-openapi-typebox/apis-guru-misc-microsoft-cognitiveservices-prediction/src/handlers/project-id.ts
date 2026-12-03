import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CustomVisionErrorSchema, ImagePredictionSchema, ImageUrlSchema } from '../components'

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

export const projectIdHandler = new Hono()
  .post(
    '/:projectId/classify/iterations/:publishedName/image',
    describeRoute({
      operationId: 'ClassifyImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful ClassifyImage request': {
                  $ref: '#/components/examples/Successful_ClassifyImage_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ClassifyImage request': {
                  $ref: '#/components/examples/Successful_ClassifyImage_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ClassifyImage request': {
                  $ref: '#/components/examples/Successful_ClassifyImage_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Classify an image and saves the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ application: Type.Optional(Type.String()) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageData: Type.String({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/image/nostore',
    describeRoute({
      operationId: 'ClassifyImageWithNoStore',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful ClassifyImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ClassifyImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ClassifyImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Classify an image without saving the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ application: Type.Optional(Type.String()) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageData: Type.String({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url',
    describeRoute({
      operationId: 'ClassifyImageUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful ClassifyImageUrl request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrl_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ClassifyImageUrl request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrl_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ClassifyImageUrl request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrl_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Classify an image url and saves the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ application: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ImageUrlSchema)),
    validator('form', toStandardSchemaV1(ImageUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url/nostore',
    describeRoute({
      operationId: 'ClassifyImageUrlWithNoStore',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful ClassifyImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrlWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ClassifyImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrlWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ClassifyImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrlWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Classify an image url without saving the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ application: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ImageUrlSchema)),
    validator('form', toStandardSchemaV1(ImageUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image',
    describeRoute({
      operationId: 'DetectImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful DetectImage request': {
                  $ref: '#/components/examples/Successful_DetectImage_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful DetectImage request': {
                  $ref: '#/components/examples/Successful_DetectImage_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful DetectImage request': {
                  $ref: '#/components/examples/Successful_DetectImage_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Detect objects in an image and saves the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ application: Type.Optional(Type.String()) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageData: Type.String({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image/nostore',
    describeRoute({
      operationId: 'DetectImageWithNoStore',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful DetectImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful DetectImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful DetectImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Detect objects in an image without saving the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ application: Type.Optional(Type.String()) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageData: Type.String({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url',
    describeRoute({
      operationId: 'DetectImageUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful DetectImageUrl request': {
                  $ref: '#/components/examples/Successful_DetectImageUrl_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful DetectImageUrl request': {
                  $ref: '#/components/examples/Successful_DetectImageUrl_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful DetectImageUrl request': {
                  $ref: '#/components/examples/Successful_DetectImageUrl_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Detect objects in an image url and saves the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ application: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ImageUrlSchema)),
    validator('form', toStandardSchemaV1(ImageUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url/nostore',
    describeRoute({
      operationId: 'DetectImageUrlWithNoStore',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful DetectImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageUrlWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful DetectImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageUrlWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful DetectImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageUrlWithNoStore_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Detect objects in an image url without saving the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String({ format: 'uuid' }), publishedName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ application: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ImageUrlSchema)),
    validator('form', toStandardSchemaV1(ImageUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
