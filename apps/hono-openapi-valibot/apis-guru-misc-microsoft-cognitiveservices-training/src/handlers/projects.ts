import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(v.array(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(v.array(ProjectSchema)),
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
      v.object({
        name: v.string(),
        description: v.optional(v.string()),
        domainId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        classificationType: v.optional(v.picklist(['Multiclass', 'Multilabel'])),
        targetExportPlatforms: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
          ),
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
    validator('query', v.object({ token: v.string() })),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ProjectSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          created: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Gets the date this project was created.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          description: v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the description of the project.'),
            v.metadata({ readOnly: false }),
          ),
          drModeEnabled: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                ),
              ),
              v.description(
                'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Gets the project id.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          lastModified: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Gets the date this project was last modified.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Gets or sets the name of the project.'),
            v.metadata({ readOnly: false }),
          ),
          settings: v.pipe(
            v.partial(
              v.object({
                classificationType: v.pipe(
                  v.nullable(v.picklist(['Multiclass', 'Multilabel'])),
                  v.description('Gets or sets the classification type of the project.'),
                  v.metadata({ readOnly: false }),
                ),
                detectionParameters: v.pipe(
                  v.string(),
                  v.description('Detection parameters in use, if any.'),
                  v.metadata({ readOnly: true }),
                ),
                domainId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Gets or sets the id of the Domain to use with this project.'),
                  v.metadata({ readOnly: false }),
                ),
                imageProcessingSettings: v.pipe(
                  v.partial(
                    v.object({
                      augmentationMethods: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.record(
                              v.string(),
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            ),
                          ),
                        ),
                        v.description(
                          'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
                        ),
                        v.metadata({ readOnly: false }),
                      ),
                    }),
                  ),
                  v.description(
                    'Represents image preprocessing settings used by image augmentation.',
                  ),
                ),
                targetExportPlatforms: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.picklist(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
                  ),
                  v.description(
                    'A list of ExportPlatform that the trained model should be able to support.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                useNegativeSet: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                    ),
                  ),
                  v.description('Indicates if negative set is being used.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Represents settings associated with a project.'),
          ),
          status: v.optional(
            v.pipe(
              v.picklist(['Succeeded', 'Importing', 'Failed']),
              v.description('Gets the status of the project.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          thumbnailUri: v.optional(
            v.pipe(
              v.string(),
              v.description('Gets the thumbnail url representing the image.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.description('Represents a project.'),
      ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          tagIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.minLength(0),
            v.maxLength(20),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.object({
        imageData: v.pipe(
          v.file(),
          v.description(
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
          ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          imageIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.minLength(0),
            v.maxLength(256),
          ),
          allImages: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          allIterations: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ImageFileCreateBatchSchema),
    validator(
      'form',
      v.partial(
        v.object({
          images: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    contents: v.pipe(v.string(), v.metadata({ readOnly: false })),
                    name: v.pipe(v.string(), v.metadata({ readOnly: false })),
                    regions: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            height: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Height.'),
                              v.metadata({ readOnly: false }),
                            ),
                            left: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Coordinate of the left boundary.'),
                              v.metadata({ readOnly: false }),
                            ),
                            tagId: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('Id of the tag associated with this region.'),
                              v.metadata({ readOnly: false }),
                            ),
                            top: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Coordinate of the top boundary.'),
                              v.metadata({ readOnly: false }),
                            ),
                            width: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Width.'),
                              v.metadata({ readOnly: false }),
                            ),
                          }),
                        ),
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                    tagIds: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                        ),
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                  }),
                ),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
          tagIds: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
        }),
      ),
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
              schema: resolver(v.array(ImageSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(v.array(ImageSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(v.array(ImageSchema)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          imageIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.minLength(0),
            v.maxLength(256),
          ),
          iterationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ImageIdCreateBatchSchema),
    validator(
      'form',
      v.partial(
        v.object({
          images: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('Id of the image.'),
                      v.metadata({ readOnly: false }),
                    ),
                    regions: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            height: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Height.'),
                              v.metadata({ readOnly: false }),
                            ),
                            left: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Coordinate of the left boundary.'),
                              v.metadata({ readOnly: false }),
                            ),
                            tagId: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('Id of the tag associated with this region.'),
                              v.metadata({ readOnly: false }),
                            ),
                            top: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Coordinate of the top boundary.'),
                              v.metadata({ readOnly: false }),
                            ),
                            width: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Width.'),
                              v.metadata({ readOnly: false }),
                            ),
                          }),
                        ),
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                    tagIds: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                        ),
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                  }),
                ),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
          tagIds: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ImageRegionCreateBatchSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            regions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.object({
                      height: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('Height.'),
                        v.metadata({ readOnly: false }),
                      ),
                      imageId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Id of the image.'),
                        v.metadata({ readOnly: false }),
                      ),
                      left: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('Coordinate of the left boundary.'),
                        v.metadata({ readOnly: false }),
                      ),
                      tagId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('Id of the tag associated with this region.'),
                        v.metadata({ readOnly: false }),
                      ),
                      top: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('Coordinate of the top boundary.'),
                        v.metadata({ readOnly: false }),
                      ),
                      width: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('Width.'),
                        v.metadata({ readOnly: false }),
                      ),
                    }),
                    v.description('Entry associating a region to an image.'),
                  ),
                ),
              ),
              v.metadata({ readOnly: false }),
            ),
          }),
        ),
        v.description('Batch of image region information to create.'),
      ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        regionIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(0),
          v.maxLength(64),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', SuggestedTagAndRegionQueryTokenSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            continuation: v.pipe(
              v.string(),
              v.description(
                'Continuation Id for database pagination. Initially null but later used to paginate.',
              ),
              v.metadata({ readOnly: false }),
            ),
            maxCount: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Maximum number of results you want to be returned in the response.'),
              v.metadata({ readOnly: false }),
            ),
            session: v.pipe(
              v.string(),
              v.description(
                'SessionId for database query. Initially set to null but later used to paginate.',
              ),
              v.metadata({ readOnly: false }),
            ),
            sortBy: v.pipe(
              v.picklist(['UncertaintyAscending', 'UncertaintyDescending']),
              v.description('OrderBy. Ordering mechanism for your results.'),
              v.metadata({ readOnly: false }),
            ),
            tagIds: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
              ),
              v.description('Existing TagIds in project to filter suggested tags on.'),
              v.metadata({ readOnly: false }),
            ),
            threshold: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Confidence threshold to filter suggested tags on.'),
              v.metadata({ readOnly: false }),
            ),
          }),
        ),
        v.description(
          'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
        ),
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
                v.record(
                  v.string(),
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
              ),
            },
            'application/xml': {
              examples: {
                'Successful QuerySuggestedImageCount request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImageCount_request',
                },
              },
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
              ),
            },
            'text/xml': {
              examples: {
                'Successful QuerySuggestedImageCount request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImageCount_request',
                },
              },
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', TagFilterSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            tagIds: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
              ),
              v.description('Existing TagIds in project to get suggested tags count for.'),
              v.metadata({ readOnly: false }),
            ),
            threshold: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Confidence threshold to filter suggested tags on.'),
              v.metadata({ readOnly: false }),
            ),
          }),
        ),
        v.description(
          'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
        ),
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
              schema: resolver(v.array(ImageSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(v.array(ImageSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(v.array(ImageSchema)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tagIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.minLength(0),
            v.maxLength(20),
          ),
        ),
        orderBy: v.optional(v.picklist(['Newest', 'Oldest'])),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 256 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(256),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          iterationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          tagIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ImageTagCreateBatchSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            tags: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ImageTagCreateEntrySchema),
              ),
              v.description('Image Tag entries to include in this batch.'),
              v.metadata({ readOnly: false }),
            ),
          }),
        ),
        v.description('Batch of image tags.'),
      ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        imageIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(0),
          v.maxLength(64),
        ),
        tagIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(0),
          v.maxLength(20),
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
              schema: resolver(v.array(ImageSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(v.array(ImageSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(v.array(ImageSchema)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        orderBy: v.optional(v.picklist(['Newest', 'Oldest'])),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 256 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(256),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          iterationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ImageUrlCreateBatchSchema),
    validator(
      'form',
      v.partial(
        v.object({
          images: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  regions: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            height: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Height.'),
                              v.metadata({ readOnly: false }),
                            ),
                            left: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Coordinate of the left boundary.'),
                              v.metadata({ readOnly: false }),
                            ),
                            tagId: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('Id of the tag associated with this region.'),
                              v.metadata({ readOnly: false }),
                            ),
                            top: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Coordinate of the top boundary.'),
                              v.metadata({ readOnly: false }),
                            ),
                            width: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Width.'),
                              v.metadata({ readOnly: false }),
                            ),
                          }),
                        ),
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                  ),
                  tagIds: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                        ),
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('Url of the image.'),
                    v.metadata({ readOnly: false }),
                  ),
                }),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
          tagIds: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        imageId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
              schema: resolver(v.array(IterationSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(v.array(IterationSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(v.array(IterationSchema)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', IterationSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          classificationType: v.optional(
            v.pipe(
              v.nullable(v.picklist(['Multiclass', 'Multilabel'])),
              v.description('Gets the classification type of the project.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          created: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Gets the time this iteration was completed.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          domainId: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description('Get or sets a guid of the domain the iteration has been trained on.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          exportable: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Whether the iteration can be exported to another format for download.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          exportableTo: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
              ),
              v.description('A set of platforms this iteration can export to.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Gets the id of the iteration.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          lastModified: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Gets the time this iteration was last modified.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Gets or sets the name of the iteration.'),
            v.metadata({ readOnly: false }),
          ),
          originalPublishResourceId: v.optional(
            v.pipe(
              v.string(),
              v.description('Resource Provider Id this iteration was originally published to.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          projectId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Gets the project id of the iteration.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          publishName: v.optional(
            v.pipe(
              v.string(),
              v.description('Name of the published model.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          reservedBudgetInHours: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Gets the reserved advanced training budget for the iteration.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          status: v.optional(
            v.pipe(
              v.string(),
              v.description('Gets the current iteration status.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          trainedAt: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('Gets the time this iteration was last modified.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          trainingTimeInMinutes: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Gets the training time for the iteration.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          trainingType: v.optional(
            v.pipe(
              v.picklist(['Regular', 'Advanced']),
              v.description('Gets the training type of the iteration.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.description('Iteration model to be sent over JSON.'),
      ),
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
              schema: resolver(v.array(ExportSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(v.array(ExportSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(v.array(ExportSchema)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        platform: v.picklist(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
        flavor: v.optional(
          v.picklist([
            'Linux',
            'Windows',
            'ONNX10',
            'ONNX12',
            'ARM',
            'TensorFlowNormal',
            'TensorFlowLite',
          ]),
        ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          threshold: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          overlapThreshold: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        }),
      ),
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
              schema: resolver(v.array(ImagePerformanceSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(v.array(ImagePerformanceSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(v.array(ImagePerformanceSchema)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        tagIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.minLength(0),
            v.maxLength(20),
          ),
        ),
        orderBy: v.optional(v.picklist(['Newest', 'Oldest'])),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 256 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(256),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          tagIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        }),
      ),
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
              schema: resolver(v.boolean()),
            },
            'application/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(v.boolean()),
            },
            'text/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(v.boolean()),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.object({ publishName: v.string(), predictionId: v.string() })),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(0),
          v.maxLength(64),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', PredictionQueryTokenSchema),
    validator(
      'form',
      v.partial(
        v.object({
          application: v.pipe(v.string(), v.metadata({ readOnly: false })),
          continuation: v.pipe(v.string(), v.metadata({ readOnly: false })),
          endTime: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
          iterationId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
          maxCount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ readOnly: false }),
          ),
          orderBy: v.pipe(
            v.picklist(['Newest', 'Oldest', 'Suggested']),
            v.metadata({ readOnly: false }),
          ),
          session: v.pipe(v.string(), v.metadata({ readOnly: false })),
          startTime: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
          tags: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                    maxThreshold: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({
                          type: 'number',
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                    minThreshold: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({
                          type: 'number',
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                  }),
                ),
              ),
            ),
            v.metadata({ readOnly: false }),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        store: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        imageData: v.pipe(
          v.file(),
          v.description(
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
          ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        store: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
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
              schema: resolver(v.array(TagSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(v.array(TagSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(v.array(TagSchema)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          iterationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        name: v.string(),
        description: v.optional(v.string()),
        type: v.optional(v.picklist(['Regular', 'Negative'])),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tagId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          iterationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tagId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tagId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', TagSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          description: v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the description of the tag.'),
            v.metadata({ readOnly: false }),
          ),
          id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Gets the Tag ID.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          imageCount: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Gets the number of images with this tag.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Gets or sets the name of the tag.'),
            v.metadata({ readOnly: false }),
          ),
          type: v.pipe(
            v.picklist(['Regular', 'Negative']),
            v.description('Gets or sets the type of the tag.'),
            v.metadata({ readOnly: false }),
          ),
        }),
        v.description('Represents a Tag.'),
      ),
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
              schema: resolver(v.array(SuggestedTagAndRegionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(v.array(SuggestedTagAndRegionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(v.array(SuggestedTagAndRegionSchema)),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        imageIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(0),
          v.maxLength(64),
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
    validator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        trainingType: v.optional(v.picklist(['Regular', 'Advanced'])),
        reservedBudgetInHours: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        forceTrain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        notificationEmailAddress: v.optional(v.string()),
      }),
    ),
    validator('json', TrainingParametersSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            selectedTags: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
              ),
              v.description(
                'List of tags selected for this training session, other tags in the project will be ignored.',
              ),
              v.metadata({ readOnly: false }),
            ),
          }),
        ),
        v.description('Parameters used for training.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
