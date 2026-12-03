import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.array(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(z.array(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(z.array(ProjectSchema)),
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
      z.object({
        name: z.string(),
        description: z.string().exactOptional(),
        domainId: z.uuid().exactOptional(),
        classificationType: z.enum(['Multiclass', 'Multilabel']).exactOptional(),
        targetExportPlatforms: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
          )
          .exactOptional(),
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
    validator('query', z.object({ token: z.string() })),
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
    validator('param', z.object({ projectId: z.uuid() })),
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
    validator('param', z.object({ projectId: z.uuid() })),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('json', ProjectSchema),
    validator(
      'form',
      z
        .object({
          created: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Gets the date this project was created.', readOnly: true })
            .exactOptional(),
          description: z
            .string()
            .nullable()
            .meta({ description: 'Gets or sets the description of the project.', readOnly: false }),
          drModeEnabled: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .stringbool()
                .nullable()
                .meta({
                  description:
                    'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
                  readOnly: true,
                }),
            )
            .exactOptional(),
          id: z
            .uuid()
            .meta({ description: 'Gets the project id.', readOnly: true })
            .exactOptional(),
          lastModified: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Gets the date this project was last modified.', readOnly: true })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Gets or sets the name of the project.', readOnly: false }),
          settings: z
            .object({
              classificationType: z
                .enum(['Multiclass', 'Multilabel'])
                .nullable()
                .meta({
                  description: 'Gets or sets the classification type of the project.',
                  readOnly: false,
                })
                .exactOptional(),
              detectionParameters: z
                .string()
                .meta({ description: 'Detection parameters in use, if any.', readOnly: true })
                .exactOptional(),
              domainId: z
                .uuid()
                .meta({
                  description: 'Gets or sets the id of the Domain to use with this project.',
                  readOnly: false,
                })
                .exactOptional(),
              imageProcessingSettings: z
                .object({
                  augmentationMethods: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .record(z.string(), z.stringbool())
                        .nullable()
                        .meta({
                          description:
                            'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
                          readOnly: false,
                        }),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Represents image preprocessing settings used by image augmentation.',
                })
                .exactOptional(),
              targetExportPlatforms: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
                )
                .meta({
                  description:
                    'A list of ExportPlatform that the trained model should be able to support.',
                  readOnly: false,
                })
                .exactOptional(),
              useNegativeSet: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .stringbool()
                    .nullable()
                    .meta({
                      description: 'Indicates if negative set is being used.',
                      readOnly: true,
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Represents settings associated with a project.' }),
          status: z
            .enum(['Succeeded', 'Importing', 'Failed'])
            .meta({ description: 'Gets the status of the project.', readOnly: false })
            .exactOptional(),
          thumbnailUri: z
            .string()
            .meta({ description: 'Gets the thumbnail url representing the image.', readOnly: true })
            .exactOptional(),
        })
        .meta({ description: 'Represents a project.' }),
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
    validator('param', z.object({ projectId: z.uuid() })),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(20),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        imageData: z
          .file()
          .meta({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
          }),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        imageIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(256),
          )
          .exactOptional(),
        allImages: z.stringbool().exactOptional(),
        allIterations: z.stringbool().exactOptional(),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('json', ImageFileCreateBatchSchema),
    validator(
      'form',
      z.object({
        images: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                contents: z.string().meta({ readOnly: false }).exactOptional(),
                name: z.string().meta({ readOnly: false }).exactOptional(),
                regions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        height: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({ description: 'Height.', readOnly: false }),
                        left: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({
                            description: 'Coordinate of the left boundary.',
                            readOnly: false,
                          }),
                        tagId: z
                          .uuid()
                          .meta({
                            description: 'Id of the tag associated with this region.',
                            readOnly: false,
                          }),
                        top: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({
                            description: 'Coordinate of the top boundary.',
                            readOnly: false,
                          }),
                        width: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({ description: 'Width.', readOnly: false }),
                      }),
                    ),
                  )
                  .meta({ readOnly: false })
                  .exactOptional(),
                tagIds: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.uuid()),
                  )
                  .meta({ readOnly: false })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ readOnly: false })
          .exactOptional(),
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ readOnly: false })
          .exactOptional(),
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
              schema: resolver(z.array(ImageSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(z.array(ImageSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(z.array(ImageSchema)),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        imageIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(256),
          )
          .exactOptional(),
        iterationId: z.uuid().exactOptional(),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('json', ImageIdCreateBatchSchema),
    validator(
      'form',
      z.object({
        images: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .uuid()
                  .meta({ description: 'Id of the image.', readOnly: false })
                  .exactOptional(),
                regions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        height: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({ description: 'Height.', readOnly: false }),
                        left: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({
                            description: 'Coordinate of the left boundary.',
                            readOnly: false,
                          }),
                        tagId: z
                          .uuid()
                          .meta({
                            description: 'Id of the tag associated with this region.',
                            readOnly: false,
                          }),
                        top: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({
                            description: 'Coordinate of the top boundary.',
                            readOnly: false,
                          }),
                        width: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({ description: 'Width.', readOnly: false }),
                      }),
                    ),
                  )
                  .meta({ readOnly: false })
                  .exactOptional(),
                tagIds: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.uuid()),
                  )
                  .meta({ readOnly: false })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ readOnly: false })
          .exactOptional(),
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ readOnly: false })
          .exactOptional(),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('json', ImageRegionCreateBatchSchema),
    validator(
      'form',
      z
        .object({
          regions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Height.', readOnly: false }),
                    imageId: z.uuid().meta({ description: 'Id of the image.', readOnly: false }),
                    left: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
                    tagId: z
                      .uuid()
                      .meta({
                        description: 'Id of the tag associated with this region.',
                        readOnly: false,
                      }),
                    top: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
                    width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Width.', readOnly: false }),
                  })
                  .meta({ description: 'Entry associating a region to an image.' }),
              ),
            )
            .meta({ readOnly: false })
            .exactOptional(),
        })
        .meta({ description: 'Batch of image region information to create.' }),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        regionIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(64),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('query', z.object({ iterationId: z.uuid() })),
    validator('json', SuggestedTagAndRegionQueryTokenSchema),
    validator(
      'form',
      z
        .object({
          continuation: z
            .string()
            .meta({
              description:
                'Continuation Id for database pagination. Initially null but later used to paginate.',
              readOnly: false,
            })
            .exactOptional(),
          maxCount: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'Maximum number of results you want to be returned in the response.',
              readOnly: false,
            })
            .exactOptional(),
          session: z
            .string()
            .meta({
              description:
                'SessionId for database query. Initially set to null but later used to paginate.',
              readOnly: false,
            })
            .exactOptional(),
          sortBy: z
            .enum(['UncertaintyAscending', 'UncertaintyDescending'])
            .meta({ description: 'OrderBy. Ordering mechanism for your results.', readOnly: false })
            .exactOptional(),
          tagIds: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .meta({
              description: 'Existing TagIds in project to filter suggested tags on.',
              readOnly: false,
            })
            .exactOptional(),
          threshold: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({
              description: 'Confidence threshold to filter suggested tags on.',
              readOnly: false,
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
        }),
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
              schema: resolver(z.record(z.string(), z.int32())),
            },
            'application/xml': {
              examples: {
                'Successful QuerySuggestedImageCount request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImageCount_request',
                },
              },
              schema: resolver(z.record(z.string(), z.int32())),
            },
            'text/xml': {
              examples: {
                'Successful QuerySuggestedImageCount request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImageCount_request',
                },
              },
              schema: resolver(z.record(z.string(), z.int32())),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('query', z.object({ iterationId: z.uuid() })),
    validator('json', TagFilterSchema),
    validator(
      'form',
      z
        .object({
          tagIds: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .meta({
              description: 'Existing TagIds in project to get suggested tags count for.',
              readOnly: false,
            })
            .exactOptional(),
          threshold: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({
              description: 'Confidence threshold to filter suggested tags on.',
              readOnly: false,
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
        }),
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
              schema: resolver(z.array(ImageSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(z.array(ImageSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(z.array(ImageSchema)),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        iterationId: z.uuid().exactOptional(),
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(20),
          )
          .exactOptional(),
        orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(256),
          )
          .default(50)
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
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
              schema: resolver(z.int32()),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(z.int32()),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(z.int32()),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        iterationId: z.uuid().exactOptional(),
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('json', ImageTagCreateBatchSchema),
    validator(
      'form',
      z
        .object({
          tags: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTagCreateEntrySchema),
            )
            .meta({ description: 'Image Tag entries to include in this batch.', readOnly: false })
            .exactOptional(),
        })
        .meta({ description: 'Batch of image tags.' }),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        imageIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(64),
        ),
        tagIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(20),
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
              schema: resolver(z.array(ImageSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(z.array(ImageSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(z.array(ImageSchema)),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        iterationId: z.uuid().exactOptional(),
        orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(256),
          )
          .default(50)
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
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
              schema: resolver(z.int32()),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(z.int32()),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(z.int32()),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('query', z.object({ iterationId: z.uuid().exactOptional() })),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('json', ImageUrlCreateBatchSchema),
    validator(
      'form',
      z.object({
        images: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                regions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        height: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({ description: 'Height.', readOnly: false }),
                        left: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({
                            description: 'Coordinate of the left boundary.',
                            readOnly: false,
                          }),
                        tagId: z
                          .uuid()
                          .meta({
                            description: 'Id of the tag associated with this region.',
                            readOnly: false,
                          }),
                        top: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({
                            description: 'Coordinate of the top boundary.',
                            readOnly: false,
                          }),
                        width: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.float32(),
                          )
                          .meta({ description: 'Width.', readOnly: false }),
                      }),
                    ),
                  )
                  .meta({ readOnly: false })
                  .exactOptional(),
                tagIds: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.uuid()),
                  )
                  .meta({ readOnly: false })
                  .exactOptional(),
                url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
              }),
            ),
          )
          .meta({ readOnly: false })
          .exactOptional(),
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ readOnly: false })
          .exactOptional(),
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
    validator('param', z.object({ projectId: z.uuid(), imageId: z.uuid() })),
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
              schema: resolver(z.array(IterationSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(z.array(IterationSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(z.array(IterationSchema)),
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
    validator('param', z.object({ projectId: z.uuid() })),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    validator('json', IterationSchema),
    validator(
      'form',
      z
        .object({
          classificationType: z
            .enum(['Multiclass', 'Multilabel'])
            .nullable()
            .meta({ description: 'Gets the classification type of the project.', readOnly: true })
            .exactOptional(),
          created: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Gets the time this iteration was completed.', readOnly: true })
            .exactOptional(),
          domainId: z
            .uuid()
            .nullable()
            .meta({
              description: 'Get or sets a guid of the domain the iteration has been trained on.',
              readOnly: true,
            })
            .exactOptional(),
          exportable: z
            .stringbool()
            .meta({
              description: 'Whether the iteration can be exported to another format for download.',
              readOnly: true,
            })
            .exactOptional(),
          exportableTo: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
            )
            .meta({
              description: 'A set of platforms this iteration can export to.',
              readOnly: true,
            })
            .exactOptional(),
          id: z
            .uuid()
            .meta({ description: 'Gets the id of the iteration.', readOnly: true })
            .exactOptional(),
          lastModified: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Gets the time this iteration was last modified.',
              readOnly: true,
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Gets or sets the name of the iteration.', readOnly: false }),
          originalPublishResourceId: z
            .string()
            .meta({
              description: 'Resource Provider Id this iteration was originally published to.',
              readOnly: true,
            })
            .exactOptional(),
          projectId: z
            .uuid()
            .meta({ description: 'Gets the project id of the iteration.', readOnly: true })
            .exactOptional(),
          publishName: z
            .string()
            .meta({ description: 'Name of the published model.', readOnly: true })
            .exactOptional(),
          reservedBudgetInHours: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'Gets the reserved advanced training budget for the iteration.',
              readOnly: true,
            })
            .exactOptional(),
          status: z
            .string()
            .meta({ description: 'Gets the current iteration status.', readOnly: true })
            .exactOptional(),
          trainedAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description: 'Gets the time this iteration was last modified.',
              readOnly: true,
            })
            .exactOptional(),
          trainingTimeInMinutes: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Gets the training time for the iteration.', readOnly: true })
            .exactOptional(),
          trainingType: z
            .enum(['Regular', 'Advanced'])
            .meta({ description: 'Gets the training type of the iteration.', readOnly: true })
            .exactOptional(),
        })
        .meta({ description: 'Iteration model to be sent over JSON.' }),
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
              schema: resolver(z.array(ExportSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(z.array(ExportSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(z.array(ExportSchema)),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    validator(
      'query',
      z.object({
        platform: z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
        flavor: z
          .enum([
            'Linux',
            'Windows',
            'ONNX10',
            'ONNX12',
            'ARM',
            'TensorFlowNormal',
            'TensorFlowLite',
          ])
          .exactOptional(),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    validator(
      'query',
      z.object({
        threshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        overlapThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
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
              schema: resolver(z.array(ImagePerformanceSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(z.array(ImagePerformanceSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(z.array(ImagePerformanceSchema)),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    validator(
      'query',
      z.object({
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(20),
          )
          .exactOptional(),
        orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(256),
          )
          .default(50)
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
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
              schema: resolver(z.int32()),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(z.int32()),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(z.int32()),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    validator(
      'query',
      z.object({
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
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
              schema: resolver(z.boolean()),
            },
            'application/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(z.boolean()),
            },
            'text/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(z.boolean()),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    validator('query', z.object({ publishName: z.string(), predictionId: z.string() })),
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
    validator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(64),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('json', PredictionQueryTokenSchema),
    validator(
      'form',
      z.object({
        application: z.string().meta({ readOnly: false }).exactOptional(),
        continuation: z.string().meta({ readOnly: false }).exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: false })
          .exactOptional(),
        iterationId: z.uuid().nullable().meta({ readOnly: false }).exactOptional(),
        maxCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ readOnly: false })
          .exactOptional(),
        orderBy: z
          .enum(['Newest', 'Oldest', 'Suggested'])
          .meta({ readOnly: false })
          .exactOptional(),
        session: z.string().meta({ readOnly: false }).exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: false })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.uuid().meta({ readOnly: false }).exactOptional(),
                maxThreshold: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32(),
                  )
                  .meta({ readOnly: false })
                  .exactOptional(),
                minThreshold: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32(),
                  )
                  .meta({ readOnly: false })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ readOnly: false })
          .exactOptional(),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        iterationId: z.uuid().exactOptional(),
        store: z.stringbool().default(true).exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        imageData: z
          .file()
          .meta({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
          }),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        iterationId: z.uuid().exactOptional(),
        store: z.stringbool().default(true).exactOptional(),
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
              schema: resolver(z.array(TagSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(z.array(TagSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(z.array(TagSchema)),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator('query', z.object({ iterationId: z.uuid().exactOptional() })),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        name: z.string(),
        description: z.string().exactOptional(),
        type: z.enum(['Regular', 'Negative']).exactOptional(),
      }),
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
    validator('param', z.object({ projectId: z.uuid(), tagId: z.uuid() })),
    validator('query', z.object({ iterationId: z.uuid().exactOptional() })),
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
    validator('param', z.object({ projectId: z.uuid(), tagId: z.uuid() })),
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
    validator('param', z.object({ projectId: z.uuid(), tagId: z.uuid() })),
    validator('json', TagSchema),
    validator(
      'form',
      z
        .object({
          description: z
            .string()
            .nullable()
            .meta({ description: 'Gets or sets the description of the tag.', readOnly: false }),
          id: z.uuid().meta({ description: 'Gets the Tag ID.', readOnly: true }).exactOptional(),
          imageCount: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Gets the number of images with this tag.', readOnly: true })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Gets or sets the name of the tag.', readOnly: false }),
          type: z
            .enum(['Regular', 'Negative'])
            .meta({ description: 'Gets or sets the type of the tag.', readOnly: false }),
        })
        .meta({ description: 'Represents a Tag.' }),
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
              schema: resolver(z.array(SuggestedTagAndRegionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(z.array(SuggestedTagAndRegionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(z.array(SuggestedTagAndRegionSchema)),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        iterationId: z.uuid(),
        imageIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(64),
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
    validator('param', z.object({ projectId: z.uuid() })),
    validator(
      'query',
      z.object({
        trainingType: z.enum(['Regular', 'Advanced']).exactOptional(),
        reservedBudgetInHours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        forceTrain: z.stringbool().default(false).exactOptional(),
        notificationEmailAddress: z.string().exactOptional(),
      }),
    ),
    validator('json', TrainingParametersSchema),
    validator(
      'form',
      z
        .object({
          selectedTags: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .meta({
              description:
                'List of tags selected for this training session, other tags in the project will be ignored.',
              readOnly: false,
            })
            .exactOptional(),
        })
        .meta({ description: 'Parameters used for training.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
