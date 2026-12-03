import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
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
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateProject request': {
                  $ref: '#/components/examples/Successful_CreateProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateProject request': {
                  $ref: '#/components/examples/Successful_CreateProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          description: Schema.optionalKey(Schema.String),
          domainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          classificationType: Schema.optionalKey(Schema.Literals(['Multiclass', 'Multilabel'])),
          targetExportPlatforms: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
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
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ImportProject request': {
                  $ref: '#/components/examples/Successful_ImportProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ImportProject request': {
                  $ref: '#/components/examples/Successful_ImportProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Imports a project.',
      tags: ['ProjectApi'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetProject request': {
                  $ref: '#/components/examples/Successful_GetProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetProject request': {
                  $ref: '#/components/examples/Successful_GetProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get a specific project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Delete a specific project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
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
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful UpdateProject request': {
                  $ref: '#/components/examples/Successful_UpdateProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful UpdateProject request': {
                  $ref: '#/components/examples/Successful_UpdateProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Update a specific project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Gets the date this project was created.', readOnly: true }),
          ),
          description: Schema.NullOr(Schema.String).annotate({
            description: 'Gets or sets the description of the project.',
            readOnly: false,
          }),
          drModeEnabled: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description:
                'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Gets the project id.',
              readOnly: true,
            }),
          ),
          lastModified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Gets the date this project was last modified.',
              readOnly: true,
            }),
          ),
          name: Schema.String.annotate({
            description: 'Gets or sets the name of the project.',
            readOnly: false,
          }),
          settings: Schema.Struct({
            classificationType: Schema.optionalKey(
              Schema.NullOr(Schema.Literals(['Multiclass', 'Multilabel'])).annotate({
                description: 'Gets or sets the classification type of the project.',
                readOnly: false,
              }),
            ),
            detectionParameters: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Detection parameters in use, if any.',
                readOnly: true,
              }),
            ),
            domainId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Gets or sets the id of the Domain to use with this project.',
                readOnly: false,
              }),
            ),
            imageProcessingSettings: Schema.optionalKey(
              Schema.Struct({
                augmentationMethods: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
                        Schema.Record(
                          Schema.String,
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
                    readOnly: false,
                  }),
                ),
              }).annotate({
                description: 'Represents image preprocessing settings used by image augmentation.',
              }),
            ),
            targetExportPlatforms: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
                  ),
                ),
              ).annotate({
                description:
                  'A list of ExportPlatform that the trained model should be able to support.',
                readOnly: false,
              }),
            ),
            useNegativeSet: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                ),
              ).annotate({
                description: 'Indicates if negative set is being used.',
                readOnly: true,
              }),
            ),
          }).annotate({ description: 'Represents settings associated with a project.' }),
          status: Schema.optionalKey(
            Schema.Literals(['Succeeded', 'Importing', 'Failed']).annotate({
              description: 'Gets the status of the project.',
              readOnly: false,
            }),
          ),
          thumbnailUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Gets the thumbnail url representing the image.',
              readOnly: true,
            }),
          ),
        }).annotate({ description: 'Represents a project.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(ProjectExportSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ExportProject request': {
                  $ref: '#/components/examples/Successful_ExportProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectExportSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ExportProject request': {
                  $ref: '#/components/examples/Successful_ExportProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ProjectExportSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Exports a project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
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
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromData request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromData_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromData request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromData_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Add the provided images to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isUUID())).check(
                  Schema.isMinLength(0),
                  Schema.isMaxLength(20),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageData: Schema.instanceOf(File).annotate({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Delete images from the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isUUID())).check(
                  Schema.isMinLength(0),
                  Schema.isMaxLength(256),
                ),
              ),
            ),
          ),
          allImages: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          allIterations: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromFiles request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromFiles_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromFiles request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromFiles_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Add the provided batch of images to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ImageFileCreateBatchSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          images: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    contents: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
                    name: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
                    regions: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              height: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({ description: 'Height.', readOnly: false }),
                              left: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({
                                  description: 'Coordinate of the left boundary.',
                                  readOnly: false,
                                }),
                              tagId: Schema.String.check(Schema.isUUID()).annotate({
                                description: 'Id of the tag associated with this region.',
                                readOnly: false,
                              }),
                              top: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({
                                  description: 'Coordinate of the top boundary.',
                                  readOnly: false,
                                }),
                              width: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({ description: 'Width.', readOnly: false }),
                            }),
                          ),
                        ),
                      ).annotate({ readOnly: false }),
                    ),
                    tagIds: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
                      ).annotate({ readOnly: false }),
                    ),
                  }),
                ),
              ),
            ).annotate({ readOnly: false }),
          ),
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ).annotate({ readOnly: false }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get images by id for a given project iteration.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isUUID())).check(
                  Schema.isMinLength(0),
                  Schema.isMaxLength(256),
                ),
              ),
            ),
          ),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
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
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromPredictions request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromPredictions_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromPredictions request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromPredictions_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Add the specified predicted images to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ImageIdCreateBatchSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          images: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Id of the image.',
                        readOnly: false,
                      }),
                    ),
                    regions: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              height: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({ description: 'Height.', readOnly: false }),
                              left: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({
                                  description: 'Coordinate of the left boundary.',
                                  readOnly: false,
                                }),
                              tagId: Schema.String.check(Schema.isUUID()).annotate({
                                description: 'Id of the tag associated with this region.',
                                readOnly: false,
                              }),
                              top: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({
                                  description: 'Coordinate of the top boundary.',
                                  readOnly: false,
                                }),
                              width: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({ description: 'Width.', readOnly: false }),
                            }),
                          ),
                        ),
                      ).annotate({ readOnly: false }),
                    ),
                    tagIds: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
                      ).annotate({ readOnly: false }),
                    ),
                  }),
                ),
              ),
            ).annotate({ readOnly: false }),
          ),
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ).annotate({ readOnly: false }),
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
              schema: resolver(Schema.toStandardSchemaV1(ImageRegionCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImageRegions request': {
                  $ref: '#/components/examples/Successful_CreateImageRegions_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageRegionCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImageRegions request': {
                  $ref: '#/components/examples/Successful_CreateImageRegions_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageRegionCreateSummarySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a set of image regions.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ImageRegionCreateBatchSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          regions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    height: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      )
                      .annotate({ description: 'Height.', readOnly: false }),
                    imageId: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Id of the image.',
                      readOnly: false,
                    }),
                    left: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      )
                      .annotate({
                        description: 'Coordinate of the left boundary.',
                        readOnly: false,
                      }),
                    tagId: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Id of the tag associated with this region.',
                      readOnly: false,
                    }),
                    top: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      )
                      .annotate({
                        description: 'Coordinate of the top boundary.',
                        readOnly: false,
                      }),
                    width: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      )
                      .annotate({ description: 'Width.', readOnly: false }),
                  }).annotate({ description: 'Entry associating a region to an image.' }),
                ),
              ),
            ).annotate({ readOnly: false }),
          ),
        }).annotate({ description: 'Batch of image region information to create.' }),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Delete a set of image regions.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          regionIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isUUID())).check(
                Schema.isMinLength(0),
                Schema.isMaxLength(64),
              ),
            ),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(SuggestedTagAndRegionQuerySchema)),
            },
            'application/xml': {
              examples: {
                'Successful QuerySuggestedImages request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImages_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SuggestedTagAndRegionQuerySchema)),
            },
            'text/xml': {
              examples: {
                'Successful QuerySuggestedImages request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImages_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SuggestedTagAndRegionQuerySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SuggestedTagAndRegionQueryTokenSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Continuation Id for database pagination. Initially null but later used to paginate.',
              readOnly: false,
            }),
          ),
          maxCount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Maximum number of results you want to be returned in the response.',
                readOnly: false,
              }),
          ),
          session: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'SessionId for database query. Initially set to null but later used to paginate.',
              readOnly: false,
            }),
          ),
          sortBy: Schema.optionalKey(
            Schema.Literals(['UncertaintyAscending', 'UncertaintyDescending']).annotate({
              description: 'OrderBy. Ordering mechanism for your results.',
              readOnly: false,
            }),
          ),
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ).annotate({
              description: 'Existing TagIds in project to filter suggested tags on.',
              readOnly: false,
            }),
          ),
          threshold: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Confidence threshold to filter suggested tags on.',
                readOnly: false,
              }),
          ),
        }).annotate({
          description:
            'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TagFilterSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ).annotate({
              description: 'Existing TagIds in project to get suggested tags count for.',
              readOnly: false,
            }),
          ),
          threshold: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Confidence threshold to filter suggested tags on.',
                readOnly: false,
              }),
          ),
        }).annotate({
          description:
            'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get tagged images for a given project iteration.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isUUID())).check(
                  Schema.isMinLength(0),
                  Schema.isMaxLength(20),
                ),
              ),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['Newest', 'Oldest'])),
          take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(256),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Gets the number of images tagged with the provided {tagIds}.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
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
              schema: resolver(Schema.toStandardSchemaV1(ImageTagCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImageTags request': {
                  $ref: '#/components/examples/Successful_CreateImageTags_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageTagCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImageTags request': {
                  $ref: '#/components/examples/Successful_CreateImageTags_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageTagCreateSummarySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Associate a set of images with a set of tags.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ImageTagCreateBatchSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ImageTagCreateEntrySchema)),
            ).annotate({
              description: 'Image Tag entries to include in this batch.',
              readOnly: false,
            }),
          ),
        }).annotate({ description: 'Batch of image tags.' }),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Remove a set of tags from a set of images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isUUID())).check(
                Schema.isMinLength(0),
                Schema.isMaxLength(64),
              ),
            ),
          ),
          tagIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isUUID())).check(
                Schema.isMinLength(0),
                Schema.isMaxLength(20),
              ),
            ),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get untagged images for a given project iteration.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          orderBy: Schema.optionalKey(Schema.Literals(['Newest', 'Oldest'])),
          take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(256),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Gets the number of untagged images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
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
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromUrls request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromUrls_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromUrls request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromUrls_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImageCreateSummarySchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Add the provided images urls to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ImageUrlCreateBatchSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          images: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    regions: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              height: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({ description: 'Height.', readOnly: false }),
                              left: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({
                                  description: 'Coordinate of the left boundary.',
                                  readOnly: false,
                                }),
                              tagId: Schema.String.check(Schema.isUUID()).annotate({
                                description: 'Id of the tag associated with this region.',
                                readOnly: false,
                              }),
                              top: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({
                                  description: 'Coordinate of the top boundary.',
                                  readOnly: false,
                                }),
                              width: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                )
                                .annotate({ description: 'Width.', readOnly: false }),
                            }),
                          ),
                        ),
                      ).annotate({ readOnly: false }),
                    ),
                    tagIds: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
                      ).annotate({ readOnly: false }),
                    ),
                    url: Schema.String.annotate({
                      description: 'Url of the image.',
                      readOnly: false,
                    }),
                  }),
                ),
              ),
            ).annotate({ readOnly: false }),
          ),
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ).annotate({ readOnly: false }),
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
              schema: resolver(Schema.toStandardSchemaV1(ImageRegionProposalSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
          },
          description: 'Error response',
        },
      },
      summary: 'Get region proposals for an image. Returns empty array if no proposals are found.',
      tags: ['ImageRegionProposalApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          imageId: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IterationSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IterationSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IterationSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get iterations for the project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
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
              schema: resolver(Schema.toStandardSchemaV1(IterationSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetIteration request': {
                  $ref: '#/components/examples/Successful_GetIteration_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IterationSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetIteration request': {
                  $ref: '#/components/examples/Successful_GetIteration_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IterationSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Delete a specific iteration of a project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(IterationSchema)),
            },
            'application/xml': {
              examples: {
                'Successful UpdateIteration request': {
                  $ref: '#/components/examples/Successful_UpdateIteration_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IterationSchema)),
            },
            'text/xml': {
              examples: {
                'Successful UpdateIteration request': {
                  $ref: '#/components/examples/Successful_UpdateIteration_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IterationSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Update a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IterationSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          classificationType: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['Multiclass', 'Multilabel'])).annotate({
              description: 'Gets the classification type of the project.',
              readOnly: true,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Gets the time this iteration was completed.',
              readOnly: true,
            }),
          ),
          domainId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Get or sets a guid of the domain the iteration has been trained on.',
              readOnly: true,
            }),
          ),
          exportable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether the iteration can be exported to another format for download.',
                readOnly: true,
              }),
          ),
          exportableTo: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
                ),
              ),
            ).annotate({
              description: 'A set of platforms this iteration can export to.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Gets the id of the iteration.',
              readOnly: true,
            }),
          ),
          lastModified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Gets the time this iteration was last modified.',
              readOnly: true,
            }),
          ),
          name: Schema.String.annotate({
            description: 'Gets or sets the name of the iteration.',
            readOnly: false,
          }),
          originalPublishResourceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Resource Provider Id this iteration was originally published to.',
              readOnly: true,
            }),
          ),
          projectId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Gets the project id of the iteration.',
              readOnly: true,
            }),
          ),
          publishName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the published model.', readOnly: true }),
          ),
          reservedBudgetInHours: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Gets the reserved advanced training budget for the iteration.',
                readOnly: true,
              }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Gets the current iteration status.',
              readOnly: true,
            }),
          ),
          trainedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Gets the time this iteration was last modified.',
              readOnly: true,
            }),
          ),
          trainingTimeInMinutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Gets the training time for the iteration.',
                readOnly: true,
              }),
          ),
          trainingType: Schema.optionalKey(
            Schema.Literals(['Regular', 'Advanced']).annotate({
              description: 'Gets the training type of the iteration.',
              readOnly: true,
            }),
          ),
        }).annotate({ description: 'Iteration model to be sent over JSON.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ExportSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ExportSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ExportSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get the list of exports for a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ExportSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ExportIteration request': {
                  $ref: '#/components/examples/Successful_ExportIteration_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExportSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ExportIteration request': {
                  $ref: '#/components/examples/Successful_ExportIteration_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExportSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Export a trained iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
          flavor: Schema.optionalKey(
            Schema.Literals([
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
              schema: resolver(Schema.toStandardSchemaV1(IterationPerformanceSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetIterationPerformance request': {
                  $ref: '#/components/examples/Successful_GetIterationPerformance_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IterationPerformanceSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetIterationPerformance request': {
                  $ref: '#/components/examples/Successful_GetIterationPerformance_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IterationPerformanceSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get detailed performance information about an iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          overlapThreshold: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImagePerformanceSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImagePerformanceSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImagePerformanceSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get image with its prediction for a given project iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isUUID())).check(
                  Schema.isMinLength(0),
                  Schema.isMaxLength(20),
                ),
              ),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['Newest', 'Oldest'])),
          take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(256),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)),
            },
            'application/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)),
            },
            'text/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Publish a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ publishName: Schema.String, predictionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId/publish',
    describeRoute({
      operationId: 'UnpublishIteration',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Unpublish a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Delete a set of predicted images and their associated prediction results.',
      tags: ['PredictionsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isUUID())).check(
                Schema.isMinLength(0),
                Schema.isMaxLength(64),
              ),
            ),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(PredictionQueryResultSchema)),
            },
            'application/xml': {
              examples: {
                'Successful QueryPredictions request': {
                  $ref: '#/components/examples/Successful_QueryPredictions_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PredictionQueryResultSchema)),
            },
            'text/xml': {
              examples: {
                'Successful QueryPredictions request': {
                  $ref: '#/components/examples/Successful_QueryPredictions_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PredictionQueryResultSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get images that were sent to your prediction endpoint.',
      tags: ['PredictionsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PredictionQueryTokenSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
          continuation: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
          endTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: false }),
          ),
          iterationId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
          ),
          maxCount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ readOnly: false }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals(['Newest', 'Oldest', 'Suggested']).annotate({ readOnly: false }),
          ),
          session: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
          startTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: false }),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({ readOnly: false }),
                    ),
                    maxThreshold: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        )
                        .annotate({ readOnly: false }),
                    ),
                    minThreshold: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        )
                        .annotate({ readOnly: false }),
                    ),
                  }),
                ),
              ),
            ).annotate({ readOnly: false }),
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
              schema: resolver(Schema.toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful QuickTestImage request': {
                  $ref: '#/components/examples/Successful_QuickTestImage_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful QuickTestImage request': {
                  $ref: '#/components/examples/Successful_QuickTestImage_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Quick test an image.',
      tags: ['PredictionsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          store: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageData: Schema.instanceOf(File).annotate({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
          }),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful QuickTestImageUrl request': {
                  $ref: '#/components/examples/Successful_QuickTestImageUrl_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful QuickTestImageUrl request': {
                  $ref: '#/components/examples/Successful_QuickTestImageUrl_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImagePredictionSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Quick test an image url.',
      tags: ['PredictionsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          store: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
    validator('form', Schema.toStandardSchemaV1(ImageUrlSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get the tags for a given project and iteration.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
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
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateTag request': {
                  $ref: '#/components/examples/Successful_CreateTag_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateTag request': {
                  $ref: '#/components/examples/Successful_CreateTag_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a tag for the project.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          description: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['Regular', 'Negative'])),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetTag request': {
                  $ref: '#/components/examples/Successful_GetTag_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetTag request': {
                  $ref: '#/components/examples/Successful_GetTag_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get information about a specific tag.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tagId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Delete a tag from the project.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tagId: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
            'application/xml': {
              examples: {
                'Successful UpdateTag request': {
                  $ref: '#/components/examples/Successful_UpdateTag_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
            'text/xml': {
              examples: {
                'Successful UpdateTag request': {
                  $ref: '#/components/examples/Successful_UpdateTag_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Update a tag.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tagId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TagSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.NullOr(Schema.String).annotate({
            description: 'Gets or sets the description of the tag.',
            readOnly: false,
          }),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Gets the Tag ID.',
              readOnly: true,
            }),
          ),
          imageCount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Gets the number of images with this tag.',
                readOnly: true,
              }),
          ),
          name: Schema.String.annotate({
            description: 'Gets or sets the name of the tag.',
            readOnly: false,
          }),
          type: Schema.Literals(['Regular', 'Negative']).annotate({
            description: 'Gets or sets the type of the tag.',
            readOnly: false,
          }),
        }).annotate({ description: 'Represents a Tag.' }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SuggestedTagAndRegionSchema)),
              ),
            },
            'application/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SuggestedTagAndRegionSchema)),
              ),
            },
            'text/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SuggestedTagAndRegionSchema)),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iterationId: Schema.String.check(Schema.isUUID()),
          imageIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isUUID())).check(
                Schema.isMinLength(0),
                Schema.isMaxLength(64),
              ),
            ),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(IterationSchema)),
            },
            'application/xml': {
              examples: {
                'Successful TrainProject request': {
                  $ref: '#/components/examples/Successful_TrainProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IterationSchema)),
            },
            'text/xml': {
              examples: {
                'Successful TrainProject request': {
                  $ref: '#/components/examples/Successful_TrainProject_request',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IterationSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Queues project for training.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trainingType: Schema.optionalKey(Schema.Literals(['Regular', 'Advanced'])),
          reservedBudgetInHours: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          forceTrain: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          notificationEmailAddress: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TrainingParametersSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selectedTags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ).annotate({
              description:
                'List of tags selected for this training session, other tags in the project will be ignored.',
              readOnly: false,
            }),
          ),
        }).annotate({ description: 'Parameters used for training.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
