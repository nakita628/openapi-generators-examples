import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CustomVisionErrorSchema,
  ExportSchema,
  ImageSchema,
  ImageCreateSummarySchema,
  ImageFileCreateBatchSchema,
  ImageIdCreateBatchSchema,
  ImagePerformanceSchema,
  ImagePredictionSchema,
  ImageRegionCreateBatchSchema,
  ImageRegionCreateSummarySchema,
  ImageRegionProposalSchema,
  ImageTagCreateBatchSchema,
  ImageTagCreateEntrySchema,
  ImageTagCreateSummarySchema,
  ImageUrlSchema,
  ImageUrlCreateBatchSchema,
  IterationSchema,
  IterationPerformanceSchema,
  PredictionQueryResultSchema,
  PredictionQueryTokenSchema,
  ProjectSchema,
  ProjectExportSchema,
  SuggestedTagAndRegionSchema,
  SuggestedTagAndRegionQuerySchema,
  SuggestedTagAndRegionQueryTokenSchema,
  TagSchema,
  TagFilterSchema,
  TrainingParametersSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    describeRoute({
      operationId: 'GetProjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(type(ProjectSchema).array()),
            },
            'application/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(type(ProjectSchema).array()),
            },
            'text/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(type(ProjectSchema).array()),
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
      summary: 'Get your projects.',
      tags: ['ProjectApi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects',
    describeRoute({
      operationId: 'CreateProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful CreateProject request': {
                  $ref: '#/components/examples/Successful_CreateProject_request',
                },
              },
              schema: resolver(ProjectSchema),
            },
            'application/xml': {
              examples: {
                'Successful CreateProject request': {
                  $ref: '#/components/examples/Successful_CreateProject_request',
                },
              },
              schema: resolver(ProjectSchema),
            },
            'text/xml': {
              examples: {
                'Successful CreateProject request': {
                  $ref: '#/components/examples/Successful_CreateProject_request',
                },
              },
              schema: resolver(ProjectSchema),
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
      summary: 'Create a project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'query',
      type({
        name: 'string',
        'description?': 'string',
        'domainId?': 'string.uuid',
        'classificationType?': "'Multiclass' | 'Multilabel'",
        'targetExportPlatforms?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/import',
    describeRoute({
      operationId: 'ImportProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful ImportProject request': {
                  $ref: '#/components/examples/Successful_ImportProject_request',
                },
              },
              schema: resolver(ProjectSchema),
            },
            'application/xml': {
              examples: {
                'Successful ImportProject request': {
                  $ref: '#/components/examples/Successful_ImportProject_request',
                },
              },
              schema: resolver(ProjectSchema),
            },
            'text/xml': {
              examples: {
                'Successful ImportProject request': {
                  $ref: '#/components/examples/Successful_ImportProject_request',
                },
              },
              schema: resolver(ProjectSchema),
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
      summary: 'Imports a project.',
      tags: ['ProjectApi'],
    }),
    validator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId',
    describeRoute({
      operationId: 'GetProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetProject request': {
                  $ref: '#/components/examples/Successful_GetProject_request',
                },
              },
              schema: resolver(ProjectSchema),
            },
            'application/xml': {
              examples: {
                'Successful GetProject request': {
                  $ref: '#/components/examples/Successful_GetProject_request',
                },
              },
              schema: resolver(ProjectSchema),
            },
            'text/xml': {
              examples: {
                'Successful GetProject request': {
                  $ref: '#/components/examples/Successful_GetProject_request',
                },
              },
              schema: resolver(ProjectSchema),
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
      summary: 'Get a specific project.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId',
    describeRoute({
      operationId: 'DeleteProject',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { '*/*': { schema: resolver(CustomVisionErrorSchema) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a specific project.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId',
    describeRoute({
      operationId: 'UpdateProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful UpdateProject request': {
                  $ref: '#/components/examples/Successful_UpdateProject_request',
                },
              },
              schema: resolver(ProjectSchema),
            },
            'application/xml': {
              examples: {
                'Successful UpdateProject request': {
                  $ref: '#/components/examples/Successful_UpdateProject_request',
                },
              },
              schema: resolver(ProjectSchema),
            },
            'text/xml': {
              examples: {
                'Successful UpdateProject request': {
                  $ref: '#/components/examples/Successful_UpdateProject_request',
                },
              },
              schema: resolver(ProjectSchema),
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
      summary: 'Update a specific project.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('json', ProjectSchema),
    validator(
      'form',
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets the date this project was created.'),
        description: type('string | null').describe('Gets or sets the description of the project.'),
        'drModeEnabled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
            ),
        ),
        'id?': type('string.uuid').describe('Gets the project id.'),
        'lastModified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets the date this project was last modified.'),
        name: type('string').describe('Gets or sets the name of the project.'),
        settings: type({
          'classificationType?': type("'Multiclass' | 'Multilabel' | null").describe(
            'Gets or sets the classification type of the project.',
          ),
          'detectionParameters?': type('string').describe('Detection parameters in use, if any.'),
          'domainId?': type('string.uuid').describe(
            'Gets or sets the id of the Domain to use with this project.',
          ),
          'imageProcessingSettings?': type({
            'augmentationMethods?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type({
                  '[string]': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                }),
              )
                .or('null')
                .describe(
                  'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
                ),
            ),
          }).describe('Represents image preprocessing settings used by image augmentation.'),
          'targetExportPlatforms?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'").array(),
            )
            .describe('A list of ExportPlatform that the trained model should be able to support.'),
          'useNegativeSet?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            )
              .or('null')
              .describe('Indicates if negative set is being used.'),
          ),
        }).describe('Represents settings associated with a project.'),
        'status?': type("'Succeeded' | 'Importing' | 'Failed'").describe(
          'Gets the status of the project.',
        ),
        'thumbnailUri?': type('string').describe('Gets the thumbnail url representing the image.'),
      }).describe('Represents a project.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/export',
    describeRoute({
      operationId: 'ExportProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful ExportProject request': {
                  $ref: '#/components/examples/Successful_ExportProject_request',
                },
              },
              schema: resolver(ProjectExportSchema),
            },
            'application/xml': {
              examples: {
                'Successful ExportProject request': {
                  $ref: '#/components/examples/Successful_ExportProject_request',
                },
              },
              schema: resolver(ProjectExportSchema),
            },
            'text/xml': {
              examples: {
                'Successful ExportProject request': {
                  $ref: '#/components/examples/Successful_ExportProject_request',
                },
              },
              schema: resolver(ProjectExportSchema),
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
      summary: 'Exports a project.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images',
    describeRoute({
      description:
        'This API accepts body content as multipart/form-data and application/octet-stream. When using multipart\r\nmultiple image files can be sent at once, with a maximum of 64 files',
      operationId: 'CreateImagesFromData',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful CreateImagesFromData request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromData_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromData request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromData_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromData request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromData_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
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
      summary: 'Add the provided images to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'tagIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        ),
      }),
    ),
    validator(
      'form',
      type({
        imageData: type('File').describe(
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/images',
    describeRoute({
      operationId: 'DeleteImages',
      responses: {
        '202': { description: 'Accepted' },
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(CustomVisionErrorSchema) },
            'application/xml': { schema: resolver(CustomVisionErrorSchema) },
            'text/xml': { schema: resolver(CustomVisionErrorSchema) },
          },
          description: 'Error response',
        },
      },
      summary: 'Delete images from the set of training images.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'imageIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 256')),
        ),
        'allImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allIterations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/files',
    describeRoute({
      description:
        'This API accepts a batch of files, and optionally tags, to create images. There is a limit of 64 images and 20 tags.',
      operationId: 'CreateImagesFromFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful CreateImagesFromFiles request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromFiles_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromFiles request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromFiles_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromFiles request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromFiles_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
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
      summary: 'Add the provided batch of images to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('json', ImageFileCreateBatchSchema),
    validator(
      'form',
      type({
        'images?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'contents?': 'string',
              'name?': 'string',
              'regions?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    height: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Height.'),
                    left: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Coordinate of the left boundary.'),
                    tagId: type('string.uuid').describe(
                      'Id of the tag associated with this region.',
                    ),
                    top: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Coordinate of the top boundary.'),
                    width: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Width.'),
                  }),
                ).array(),
              ),
              'tagIds?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.uuid[]'),
            }),
          ).array(),
        ),
        'tagIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/id',
    describeRoute({
      description:
        'This API will return a set of Images for the specified tags and optionally iteration. If no iteration is specified the\r\ncurrent workspace is used.',
      operationId: 'GetImagesByIds',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(type(ImageSchema).array()),
            },
            'application/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(type(ImageSchema).array()),
            },
            'text/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(type(ImageSchema).array()),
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
      summary: 'Get images by id for a given project iteration.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'imageIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 256')),
        ),
        'iterationId?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/predictions',
    describeRoute({
      description:
        'This API creates a batch of images from predicted images specified. There is a limit of 64 images and 20 tags.',
      operationId: 'CreateImagesFromPredictions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful CreateImagesFromPredictions request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromPredictions_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromPredictions request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromPredictions_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromPredictions request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromPredictions_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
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
      summary: 'Add the specified predicted images to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('json', ImageIdCreateBatchSchema),
    validator(
      'form',
      type({
        'images?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('string.uuid').describe('Id of the image.'),
              'regions?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    height: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Height.'),
                    left: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Coordinate of the left boundary.'),
                    tagId: type('string.uuid').describe(
                      'Id of the tag associated with this region.',
                    ),
                    top: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Coordinate of the top boundary.'),
                    width: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Width.'),
                  }),
                ).array(),
              ),
              'tagIds?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.uuid[]'),
            }),
          ).array(),
        ),
        'tagIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/regions',
    describeRoute({
      description:
        'This API accepts a batch of image regions, and optionally tags, to update existing images with region information.\r\nThere is a limit of 64 entries in the batch.',
      operationId: 'CreateImageRegions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful CreateImageRegions request': {
                  $ref: '#/components/examples/Successful_CreateImageRegions_request',
                },
              },
              schema: resolver(ImageRegionCreateSummarySchema),
            },
            'application/xml': {
              examples: {
                'Successful CreateImageRegions request': {
                  $ref: '#/components/examples/Successful_CreateImageRegions_request',
                },
              },
              schema: resolver(ImageRegionCreateSummarySchema),
            },
            'text/xml': {
              examples: {
                'Successful CreateImageRegions request': {
                  $ref: '#/components/examples/Successful_CreateImageRegions_request',
                },
              },
              schema: resolver(ImageRegionCreateSummarySchema),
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
      summary: 'Create a set of image regions.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('json', ImageRegionCreateBatchSchema),
    validator(
      'form',
      type({
        'regions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              height: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
                .describe('Height.'),
              imageId: type('string.uuid').describe('Id of the image.'),
              left: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
                .describe('Coordinate of the left boundary.'),
              tagId: type('string.uuid').describe('Id of the tag associated with this region.'),
              top: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
                .describe('Coordinate of the top boundary.'),
              width: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
                .describe('Width.'),
            }).describe('Entry associating a region to an image.'),
          ).array(),
        ),
      }).describe('Batch of image region information to create.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/images/regions',
    describeRoute({
      operationId: 'DeleteImageRegions',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { '*/*': { schema: resolver(CustomVisionErrorSchema) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a set of image regions.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        regionIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/suggested',
    describeRoute({
      description:
        'This API will fetch untagged images filtered by suggested tags Ids. It returns an empty array if no images are found.',
      operationId: 'QuerySuggestedImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful QuerySuggestedImages request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImages_request',
                },
              },
              schema: resolver(SuggestedTagAndRegionQuerySchema),
            },
            'application/xml': {
              examples: {
                'Successful QuerySuggestedImages request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImages_request',
                },
              },
              schema: resolver(SuggestedTagAndRegionQuerySchema),
            },
            'text/xml': {
              examples: {
                'Successful QuerySuggestedImages request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImages_request',
                },
              },
              schema: resolver(SuggestedTagAndRegionQuerySchema),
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
      summary:
        'Get untagged images whose suggested tags match given tags. Returns empty array if no images are found.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('query', type({ iterationId: 'string.uuid' })),
    validator('json', SuggestedTagAndRegionQueryTokenSchema),
    validator(
      'form',
      type({
        'continuation?': type('string').describe(
          'Continuation Id for database pagination. Initially null but later used to paginate.',
        ),
        'maxCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Maximum number of results you want to be returned in the response.'),
        'session?': type('string').describe(
          'SessionId for database query. Initially set to null but later used to paginate.',
        ),
        'sortBy?': type("'UncertaintyAscending' | 'UncertaintyDescending'").describe(
          'OrderBy. Ordering mechanism for your results.',
        ),
        'tagIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('Existing TagIds in project to filter suggested tags on.'),
        'threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Confidence threshold to filter suggested tags on.'),
      }).describe(
        'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/suggested/count',
    describeRoute({
      description:
        'This API takes in tagIds to get count of untagged images per suggested tags for a given threshold.',
      operationId: 'QuerySuggestedImageCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful QuerySuggestedImageCount request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImageCount_request',
                },
              },
              schema: resolver(
                type({
                  '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
            'application/xml': {
              examples: {
                'Successful QuerySuggestedImageCount request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImageCount_request',
                },
              },
              schema: resolver(
                type({
                  '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
            'text/xml': {
              examples: {
                'Successful QuerySuggestedImageCount request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImageCount_request',
                },
              },
              schema: resolver(
                type({
                  '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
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
      summary:
        'Get count of images whose suggested tags match given tags and their probabilities are greater than or equal to the given threshold. Returns count as 0 if none found.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('query', type({ iterationId: 'string.uuid' })),
    validator('json', TagFilterSchema),
    validator(
      'form',
      type({
        'tagIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('Existing TagIds in project to get suggested tags count for.'),
        'threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Confidence threshold to filter suggested tags on.'),
      }).describe(
        'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/tagged',
    describeRoute({
      description:
        'This API supports batching and range selection. By default it will only return first 50 images matching images.\r\nUse the {take} and {skip} parameters to control how many images to return in a given batch.\r\nThe filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
      operationId: 'GetTaggedImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(type(ImageSchema).array()),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(type(ImageSchema).array()),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(type(ImageSchema).array()),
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
      summary: 'Get tagged images for a given project iteration.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'iterationId?': 'string.uuid',
        'tagIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        ),
        'orderBy?': "'Newest' | 'Oldest'",
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 256',
          ),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/tagged/count',
    describeRoute({
      description:
        'The filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
      operationId: 'GetTaggedImageCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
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
      summary: 'Gets the number of images tagged with the provided {tagIds}.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'iterationId?': 'string.uuid',
        'tagIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/tags',
    describeRoute({
      operationId: 'CreateImageTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful CreateImageTags request': {
                  $ref: '#/components/examples/Successful_CreateImageTags_request',
                },
              },
              schema: resolver(ImageTagCreateSummarySchema),
            },
            'application/xml': {
              examples: {
                'Successful CreateImageTags request': {
                  $ref: '#/components/examples/Successful_CreateImageTags_request',
                },
              },
              schema: resolver(ImageTagCreateSummarySchema),
            },
            'text/xml': {
              examples: {
                'Successful CreateImageTags request': {
                  $ref: '#/components/examples/Successful_CreateImageTags_request',
                },
              },
              schema: resolver(ImageTagCreateSummarySchema),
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
      summary: 'Associate a set of images with a set of tags.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('json', ImageTagCreateBatchSchema),
    validator(
      'form',
      type({
        'tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTagCreateEntrySchema).array(),
          )
          .describe('Image Tag entries to include in this batch.'),
      }).describe('Batch of image tags.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/images/tags',
    describeRoute({
      operationId: 'DeleteImageTags',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { '*/*': { schema: resolver(CustomVisionErrorSchema) } },
          description: 'Error response',
        },
      },
      summary: 'Remove a set of tags from a set of images.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        imageIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
        ),
        tagIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/untagged',
    describeRoute({
      description:
        'This API supports batching and range selection. By default it will only return first 50 images matching images.\r\nUse the {take} and {skip} parameters to control how many images to return in a given batch.',
      operationId: 'GetUntaggedImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(type(ImageSchema).array()),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(type(ImageSchema).array()),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(type(ImageSchema).array()),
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
      summary: 'Get untagged images for a given project iteration.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'iterationId?': 'string.uuid',
        'orderBy?': "'Newest' | 'Oldest'",
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 256',
          ),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/untagged/count',
    describeRoute({
      description:
        'This API returns the images which have no tags for a given project and optionally an iteration. If no iteration is specified the\r\ncurrent workspace is used.',
      operationId: 'GetUntaggedImageCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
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
      summary: 'Gets the number of untagged images.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('query', type({ 'iterationId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/urls',
    describeRoute({
      description:
        'This API accepts a batch of urls, and optionally tags, to create images. There is a limit of 64 images and 20 tags.',
      operationId: 'CreateImagesFromUrls',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful CreateImagesFromUrls request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromUrls_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromUrls request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromUrls_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromUrls request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromUrls_request',
                },
              },
              schema: resolver(ImageCreateSummarySchema),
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
      summary: 'Add the provided images urls to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('json', ImageUrlCreateBatchSchema),
    validator(
      'form',
      type({
        'images?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'regions?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    height: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Height.'),
                    left: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Coordinate of the left boundary.'),
                    tagId: type('string.uuid').describe(
                      'Id of the tag associated with this region.',
                    ),
                    top: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Coordinate of the top boundary.'),
                    width: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      )
                      .describe('Width.'),
                  }),
                ).array(),
              ),
              'tagIds?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.uuid[]'),
              url: type('string').describe('Url of the image.'),
            }),
          ).array(),
        ),
        'tagIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/:imageId/regionproposals',
    describeRoute({
      description:
        'This API will get region proposals for an image along with confidences for the region. It returns an empty array if no proposals are found.',
      operationId: 'GetImageRegionProposals',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetImageRegionProposals request': {
                  $ref: '#/components/examples/Successful_GetImageRegionProposals_request',
                },
              },
              schema: resolver(ImageRegionProposalSchema),
            },
          },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(CustomVisionErrorSchema) } },
          description: 'Error response',
        },
      },
      summary: 'Get region proposals for an image. Returns empty array if no proposals are found.',
      tags: ['ImageRegionProposalApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', imageId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations',
    describeRoute({
      operationId: 'GetIterations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(type(IterationSchema).array()),
            },
            'application/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(type(IterationSchema).array()),
            },
            'text/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(type(IterationSchema).array()),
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
      summary: 'Get iterations for the project.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId',
    describeRoute({
      operationId: 'GetIteration',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetIteration request': {
                  $ref: '#/components/examples/Successful_GetIteration_request',
                },
              },
              schema: resolver(IterationSchema),
            },
            'application/xml': {
              examples: {
                'Successful GetIteration request': {
                  $ref: '#/components/examples/Successful_GetIteration_request',
                },
              },
              schema: resolver(IterationSchema),
            },
            'text/xml': {
              examples: {
                'Successful GetIteration request': {
                  $ref: '#/components/examples/Successful_GetIteration_request',
                },
              },
              schema: resolver(IterationSchema),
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
      summary: 'Get a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId',
    describeRoute({
      operationId: 'DeleteIteration',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { '*/*': { schema: resolver(CustomVisionErrorSchema) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a specific iteration of a project.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId/iterations/:iterationId',
    describeRoute({
      operationId: 'UpdateIteration',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful UpdateIteration request': {
                  $ref: '#/components/examples/Successful_UpdateIteration_request',
                },
              },
              schema: resolver(IterationSchema),
            },
            'application/xml': {
              examples: {
                'Successful UpdateIteration request': {
                  $ref: '#/components/examples/Successful_UpdateIteration_request',
                },
              },
              schema: resolver(IterationSchema),
            },
            'text/xml': {
              examples: {
                'Successful UpdateIteration request': {
                  $ref: '#/components/examples/Successful_UpdateIteration_request',
                },
              },
              schema: resolver(IterationSchema),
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
      summary: 'Update a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    validator('json', IterationSchema),
    validator(
      'form',
      type({
        'classificationType?': type("'Multiclass' | 'Multilabel' | null").describe(
          'Gets the classification type of the project.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets the time this iteration was completed.'),
        'domainId?': type('string.uuid | null').describe(
          'Get or sets a guid of the domain the iteration has been trained on.',
        ),
        'exportable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the iteration can be exported to another format for download.'),
        'exportableTo?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'").array(),
          )
          .describe('A set of platforms this iteration can export to.'),
        'id?': type('string.uuid').describe('Gets the id of the iteration.'),
        'lastModified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets the time this iteration was last modified.'),
        name: type('string').describe('Gets or sets the name of the iteration.'),
        'originalPublishResourceId?': type('string').describe(
          'Resource Provider Id this iteration was originally published to.',
        ),
        'projectId?': type('string.uuid').describe('Gets the project id of the iteration.'),
        'publishName?': type('string').describe('Name of the published model.'),
        'reservedBudgetInHours?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets the reserved advanced training budget for the iteration.'),
        'status?': type('string').describe('Gets the current iteration status.'),
        'trainedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets the time this iteration was last modified.'),
        'trainingTimeInMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets the training time for the iteration.'),
        'trainingType?': type("'Regular' | 'Advanced'").describe(
          'Gets the training type of the iteration.',
        ),
      }).describe('Iteration model to be sent over JSON.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/export',
    describeRoute({
      operationId: 'GetExports',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(type(ExportSchema).array()),
            },
            'application/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(type(ExportSchema).array()),
            },
            'text/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(type(ExportSchema).array()),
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
      summary: 'Get the list of exports for a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/iterations/:iterationId/export',
    describeRoute({
      operationId: 'ExportIteration',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful ExportIteration request': {
                  $ref: '#/components/examples/Successful_ExportIteration_request',
                },
              },
              schema: resolver(ExportSchema),
            },
            'application/xml': {
              examples: {
                'Successful ExportIteration request': {
                  $ref: '#/components/examples/Successful_ExportIteration_request',
                },
              },
              schema: resolver(ExportSchema),
            },
            'text/xml': {
              examples: {
                'Successful ExportIteration request': {
                  $ref: '#/components/examples/Successful_ExportIteration_request',
                },
              },
              schema: resolver(ExportSchema),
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
      summary: 'Export a trained iteration.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    validator(
      'query',
      type({
        platform: "'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'",
        'flavor?':
          "'Linux' | 'Windows' | 'ONNX10' | 'ONNX12' | 'ARM' | 'TensorFlowNormal' | 'TensorFlowLite'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance',
    describeRoute({
      operationId: 'GetIterationPerformance',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetIterationPerformance request': {
                  $ref: '#/components/examples/Successful_GetIterationPerformance_request',
                },
              },
              schema: resolver(IterationPerformanceSchema),
            },
            'application/xml': {
              examples: {
                'Successful GetIterationPerformance request': {
                  $ref: '#/components/examples/Successful_GetIterationPerformance_request',
                },
              },
              schema: resolver(IterationPerformanceSchema),
            },
            'text/xml': {
              examples: {
                'Successful GetIterationPerformance request': {
                  $ref: '#/components/examples/Successful_GetIterationPerformance_request',
                },
              },
              schema: resolver(IterationPerformanceSchema),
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
      summary: 'Get detailed performance information about an iteration.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    validator(
      'query',
      type({
        'threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'overlapThreshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance/images',
    describeRoute({
      description:
        'This API supports batching and range selection. By default it will only return first 50 images matching images.\r\nUse the {take} and {skip} parameters to control how many images to return in a given batch.\r\nThe filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
      operationId: 'GetImagePerformances',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(type(ImagePerformanceSchema).array()),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(type(ImagePerformanceSchema).array()),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(type(ImagePerformanceSchema).array()),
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
      summary: 'Get image with its prediction for a given project iteration.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    validator(
      'query',
      type({
        'tagIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        ),
        'orderBy?': "'Newest' | 'Oldest'",
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 256',
          ),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance/images/count',
    describeRoute({
      description:
        'The filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
      operationId: 'GetImagePerformanceCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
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
      summary:
        'Gets the number of images tagged with the provided {tagIds} that have prediction results from\r\ntraining for the provided iteration {iterationId}.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    validator(
      'query',
      type({
        'tagIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/iterations/:iterationId/publish',
    describeRoute({
      operationId: 'PublishIteration',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(type('boolean')),
            },
            'application/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(type('boolean')),
            },
            'text/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(type('boolean')),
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
      summary: 'Publish a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    validator('query', type({ publishName: 'string', predictionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId/publish',
    describeRoute({
      operationId: 'UnpublishIteration',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { '*/*': { schema: resolver(CustomVisionErrorSchema) } },
          description: 'Error response',
        },
      },
      summary: 'Unpublish a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/predictions',
    describeRoute({
      operationId: 'DeletePrediction',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { '*/*': { schema: resolver(CustomVisionErrorSchema) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a set of predicted images and their associated prediction results.',
      tags: ['PredictionsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/predictions/query',
    describeRoute({
      operationId: 'QueryPredictions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful QueryPredictions request': {
                  $ref: '#/components/examples/Successful_QueryPredictions_request',
                },
              },
              schema: resolver(PredictionQueryResultSchema),
            },
            'application/xml': {
              examples: {
                'Successful QueryPredictions request': {
                  $ref: '#/components/examples/Successful_QueryPredictions_request',
                },
              },
              schema: resolver(PredictionQueryResultSchema),
            },
            'text/xml': {
              examples: {
                'Successful QueryPredictions request': {
                  $ref: '#/components/examples/Successful_QueryPredictions_request',
                },
              },
              schema: resolver(PredictionQueryResultSchema),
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
      summary: 'Get images that were sent to your prediction endpoint.',
      tags: ['PredictionsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('json', PredictionQueryTokenSchema),
    validator(
      'form',
      type({
        'application?': 'string',
        'continuation?': 'string',
        'endTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'iterationId?': 'string.uuid | null',
        'maxCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'orderBy?': "'Newest' | 'Oldest' | 'Suggested'",
        'session?': 'string',
        'startTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': 'string.uuid',
              'maxThreshold?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
              'minThreshold?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/quicktest/image',
    describeRoute({
      operationId: 'QuickTestImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful QuickTestImage request': {
                  $ref: '#/components/examples/Successful_QuickTestImage_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful QuickTestImage request': {
                  $ref: '#/components/examples/Successful_QuickTestImage_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful QuickTestImage request': {
                  $ref: '#/components/examples/Successful_QuickTestImage_request',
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
      summary: 'Quick test an image.',
      tags: ['PredictionsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'iterationId?': 'string.uuid',
        'store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'form',
      type({
        imageData: type('File').describe(
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/quicktest/url',
    describeRoute({
      operationId: 'QuickTestImageUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful QuickTestImageUrl request': {
                  $ref: '#/components/examples/Successful_QuickTestImageUrl_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'application/xml': {
              examples: {
                'Successful QuickTestImageUrl request': {
                  $ref: '#/components/examples/Successful_QuickTestImageUrl_request',
                },
              },
              schema: resolver(ImagePredictionSchema),
            },
            'text/xml': {
              examples: {
                'Successful QuickTestImageUrl request': {
                  $ref: '#/components/examples/Successful_QuickTestImageUrl_request',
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
      summary: 'Quick test an image url.',
      tags: ['PredictionsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'iterationId?': 'string.uuid',
        'store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ImageUrlSchema),
    validator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/tags',
    describeRoute({
      operationId: 'GetTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(type(TagSchema).array()),
            },
            'application/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(type(TagSchema).array()),
            },
            'text/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(type(TagSchema).array()),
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
      summary: 'Get the tags for a given project and iteration.',
      tags: ['TagsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator('query', type({ 'iterationId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tags',
    describeRoute({
      operationId: 'CreateTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful CreateTag request': {
                  $ref: '#/components/examples/Successful_CreateTag_request',
                },
              },
              schema: resolver(TagSchema),
            },
            'application/xml': {
              examples: {
                'Successful CreateTag request': {
                  $ref: '#/components/examples/Successful_CreateTag_request',
                },
              },
              schema: resolver(TagSchema),
            },
            'text/xml': {
              examples: {
                'Successful CreateTag request': {
                  $ref: '#/components/examples/Successful_CreateTag_request',
                },
              },
              schema: resolver(TagSchema),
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
      summary: 'Create a tag for the project.',
      tags: ['TagsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({ name: 'string', 'description?': 'string', 'type?': "'Regular' | 'Negative'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/tags/:tagId',
    describeRoute({
      operationId: 'GetTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetTag request': {
                  $ref: '#/components/examples/Successful_GetTag_request',
                },
              },
              schema: resolver(TagSchema),
            },
            'application/xml': {
              examples: {
                'Successful GetTag request': {
                  $ref: '#/components/examples/Successful_GetTag_request',
                },
              },
              schema: resolver(TagSchema),
            },
            'text/xml': {
              examples: {
                'Successful GetTag request': {
                  $ref: '#/components/examples/Successful_GetTag_request',
                },
              },
              schema: resolver(TagSchema),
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
      summary: 'Get information about a specific tag.',
      tags: ['TagsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', tagId: 'string.uuid' })),
    validator('query', type({ 'iterationId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/tags/:tagId',
    describeRoute({
      operationId: 'DeleteTag',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { '*/*': { schema: resolver(CustomVisionErrorSchema) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a tag from the project.',
      tags: ['TagsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', tagId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId/tags/:tagId',
    describeRoute({
      operationId: 'UpdateTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful UpdateTag request': {
                  $ref: '#/components/examples/Successful_UpdateTag_request',
                },
              },
              schema: resolver(TagSchema),
            },
            'application/xml': {
              examples: {
                'Successful UpdateTag request': {
                  $ref: '#/components/examples/Successful_UpdateTag_request',
                },
              },
              schema: resolver(TagSchema),
            },
            'text/xml': {
              examples: {
                'Successful UpdateTag request': {
                  $ref: '#/components/examples/Successful_UpdateTag_request',
                },
              },
              schema: resolver(TagSchema),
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
      summary: 'Update a tag.',
      tags: ['TagsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid', tagId: 'string.uuid' })),
    validator('json', TagSchema),
    validator(
      'form',
      type({
        description: type('string | null').describe('Gets or sets the description of the tag.'),
        'id?': type('string.uuid').describe('Gets the Tag ID.'),
        'imageCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets the number of images with this tag.'),
        name: type('string').describe('Gets or sets the name of the tag.'),
        type: type("'Regular' | 'Negative'").describe('Gets or sets the type of the tag.'),
      }).describe('Represents a Tag.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tagsandregions/suggestions',
    describeRoute({
      description:
        'This API will get suggested tags and regions for an array/batch of untagged images along with confidences for the tags. It returns an empty array if no tags are found.\r\nThere is a limit of 64 images in the batch.',
      operationId: 'SuggestTagsAndRegions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(type(SuggestedTagAndRegionSchema).array()),
            },
            'application/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(type(SuggestedTagAndRegionSchema).array()),
            },
            'text/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(type(SuggestedTagAndRegionSchema).array()),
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
      summary:
        'Suggest tags and regions for an array/batch of untagged images. Returns empty array if no tags are found.',
      tags: ['SuggestTagsAndRegionsApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        iterationId: 'string.uuid',
        imageIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/train',
    describeRoute({
      operationId: 'TrainProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful TrainProject request': {
                  $ref: '#/components/examples/Successful_TrainProject_request',
                },
              },
              schema: resolver(IterationSchema),
            },
            'application/xml': {
              examples: {
                'Successful TrainProject request': {
                  $ref: '#/components/examples/Successful_TrainProject_request',
                },
              },
              schema: resolver(IterationSchema),
            },
            'text/xml': {
              examples: {
                'Successful TrainProject request': {
                  $ref: '#/components/examples/Successful_TrainProject_request',
                },
              },
              schema: resolver(IterationSchema),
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
      summary: 'Queues project for training.',
      tags: ['ProjectApi'],
    }),
    validator('param', type({ projectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'trainingType?': "'Regular' | 'Advanced'",
        'reservedBudgetInHours?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'forceTrain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'notificationEmailAddress?': 'string',
      }),
    ),
    validator('json', TrainingParametersSchema),
    validator(
      'form',
      type({
        'selectedTags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe(
            'List of tags selected for this training session, other tags in the project will be ignored.',
          ),
      }).describe('Parameters used for training.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
