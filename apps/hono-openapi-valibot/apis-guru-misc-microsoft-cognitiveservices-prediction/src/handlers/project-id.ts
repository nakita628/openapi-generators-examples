import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CustomVisionErrorSchema, ImagePredictionSchema, ImageUrlSchema } from '../components'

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
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful ClassifyImage request': {
                  $ref: '#/components/examples/Successful_ClassifyImage_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful ClassifyImage request': {
                  $ref: '#/components/examples/Successful_ClassifyImage_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Classify an image and saves the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ application: v.string() }))),
    validator(
      'form',
      v.object({
        imageData: v.pipe(
          v.file(),
          v.description(
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
          ),
        ),
      }),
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
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful ClassifyImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageWithNoStore_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful ClassifyImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageWithNoStore_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Classify an image without saving the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ application: v.string() }))),
    validator(
      'form',
      v.object({
        imageData: v.pipe(
          v.file(),
          v.description(
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
          ),
        ),
      }),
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
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful ClassifyImageUrl request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrl_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful ClassifyImageUrl request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrl_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Classify an image url and saves the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ application: v.string() }))),
    validator('json', ImageUrlSchema),
    validator('form', ImageUrlSchema),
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
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful ClassifyImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrlWithNoStore_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful ClassifyImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_ClassifyImageUrlWithNoStore_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Classify an image url without saving the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ application: v.string() }))),
    validator('json', ImageUrlSchema),
    validator('form', ImageUrlSchema),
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
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful DetectImage request': {
                  $ref: '#/components/examples/Successful_DetectImage_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful DetectImage request': {
                  $ref: '#/components/examples/Successful_DetectImage_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Detect objects in an image and saves the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ application: v.string() }))),
    validator(
      'form',
      v.object({
        imageData: v.pipe(
          v.file(),
          v.description(
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
          ),
        ),
      }),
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
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful DetectImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageWithNoStore_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful DetectImageWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageWithNoStore_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Detect objects in an image without saving the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ application: v.string() }))),
    validator(
      'form',
      v.object({
        imageData: v.pipe(
          v.file(),
          v.description(
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
          ),
        ),
      }),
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
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful DetectImageUrl request': {
                  $ref: '#/components/examples/Successful_DetectImageUrl_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful DetectImageUrl request': {
                  $ref: '#/components/examples/Successful_DetectImageUrl_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Detect objects in an image url and saves the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ application: v.string() }))),
    validator('json', ImageUrlSchema),
    validator('form', ImageUrlSchema),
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
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful DetectImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageUrlWithNoStore_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful DetectImageUrlWithNoStore request': {
                  $ref: '#/components/examples/Successful_DetectImageUrlWithNoStore_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Detect objects in an image url without saving the result.',
      tags: ['ImagePredictionApi'],
    }),
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ application: v.string() }))),
    validator('json', ImageUrlSchema),
    validator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
