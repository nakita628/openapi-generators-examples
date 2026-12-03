import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetProjects request': {
                  $ref: '#/components/examples/Successful_GetProjects_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectSchema))),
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
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateProject request': {
                  $ref: '#/components/examples/Successful_CreateProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateProject request': {
                  $ref: '#/components/examples/Successful_CreateProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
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
      summary: 'Create a project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          description: Type.Optional(Type.String()),
          domainId: Type.Optional(Type.String({ format: 'uuid' })),
          classificationType: Type.Optional(
            Type.Union([Type.Literal('Multiclass'), Type.Literal('Multilabel')]),
          ),
          targetExportPlatforms: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('CoreML'),
                Type.Literal('TensorFlow'),
                Type.Literal('DockerFile'),
                Type.Literal('ONNX'),
                Type.Literal('VAIDK'),
              ]),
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
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ImportProject request': {
                  $ref: '#/components/examples/Successful_ImportProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ImportProject request': {
                  $ref: '#/components/examples/Successful_ImportProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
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
      summary: 'Imports a project.',
      tags: ['ProjectApi'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetProject request': {
                  $ref: '#/components/examples/Successful_GetProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetProject request': {
                  $ref: '#/components/examples/Successful_GetProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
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
      summary: 'Get a specific project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a specific project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
            },
            'application/xml': {
              examples: {
                'Successful UpdateProject request': {
                  $ref: '#/components/examples/Successful_UpdateProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
            },
            'text/xml': {
              examples: {
                'Successful UpdateProject request': {
                  $ref: '#/components/examples/Successful_UpdateProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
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
      summary: 'Update a specific project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ProjectSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            created: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Gets the date this project was created.',
                readOnly: true,
              }),
            ),
            description: Type.Union([
              Type.String({
                description: 'Gets or sets the description of the project.',
                readOnly: false,
              }),
              Type.Null(),
            ]),
            drModeEnabled: Type.Optional(
              Type.Union([
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Type.Null(),
              ]),
            ),
            id: Type.Optional(
              Type.String({ format: 'uuid', description: 'Gets the project id.', readOnly: true }),
            ),
            lastModified: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Gets the date this project was last modified.',
                readOnly: true,
              }),
            ),
            name: Type.String({
              description: 'Gets or sets the name of the project.',
              readOnly: false,
            }),
            settings: Type.Object(
              {
                classificationType: Type.Optional(
                  Type.Union([
                    Type.Union([Type.Literal('Multiclass'), Type.Literal('Multilabel')], {
                      description: 'Gets or sets the classification type of the project.',
                      readOnly: false,
                    }),
                    Type.Null(),
                  ]),
                ),
                detectionParameters: Type.Optional(
                  Type.String({
                    description: 'Detection parameters in use, if any.',
                    readOnly: true,
                  }),
                ),
                domainId: Type.Optional(
                  Type.String({
                    format: 'uuid',
                    description: 'Gets or sets the id of the Domain to use with this project.',
                    readOnly: false,
                  }),
                ),
                imageProcessingSettings: Type.Optional(
                  Type.Object(
                    {
                      augmentationMethods: Type.Optional(
                        Type.Union([
                          Type.Record(
                            Type.String(),
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                            {
                              description:
                                'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
                              readOnly: false,
                            },
                          ),
                          Type.Null(),
                        ]),
                      ),
                    },
                    {
                      description:
                        'Represents image preprocessing settings used by image augmentation.',
                    },
                  ),
                ),
                targetExportPlatforms: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('CoreML'),
                      Type.Literal('TensorFlow'),
                      Type.Literal('DockerFile'),
                      Type.Literal('ONNX'),
                      Type.Literal('VAIDK'),
                    ]),
                    {
                      description:
                        'A list of ExportPlatform that the trained model should be able to support.',
                      readOnly: false,
                    },
                  ),
                ),
                useNegativeSet: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Represents settings associated with a project.' },
            ),
            status: Type.Optional(
              Type.Union(
                [Type.Literal('Succeeded'), Type.Literal('Importing'), Type.Literal('Failed')],
                { description: 'Gets the status of the project.', readOnly: false },
              ),
            ),
            thumbnailUri: Type.Optional(
              Type.String({
                description: 'Gets the thumbnail url representing the image.',
                readOnly: true,
              }),
            ),
          },
          { description: 'Represents a project.' },
        ),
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
              schema: resolver(toStandardSchemaV1(ProjectExportSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ExportProject request': {
                  $ref: '#/components/examples/Successful_ExportProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectExportSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ExportProject request': {
                  $ref: '#/components/examples/Successful_ExportProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectExportSchema)),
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
      summary: 'Exports a project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromData request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromData_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromData request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromData_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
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
      summary: 'Add the provided images to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tagIds: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageData: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Delete images from the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          imageIds: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 256 }),
          ),
          allImages: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allIterations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromFiles request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromFiles_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromFiles request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromFiles_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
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
      summary: 'Add the provided batch of images to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ImageFileCreateBatchSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          images: Type.Optional(
            Type.Array(
              Type.Object({
                contents: Type.Optional(Type.String({ readOnly: false })),
                name: Type.Optional(Type.String({ readOnly: false })),
                regions: Type.Optional(
                  Type.Array(
                    Type.Object({
                      height: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      left: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      tagId: Type.String({
                        format: 'uuid',
                        description: 'Id of the tag associated with this region.',
                        readOnly: false,
                      }),
                      top: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      width: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    }),
                    { readOnly: false },
                  ),
                ),
                tagIds: Type.Optional(
                  Type.Array(Type.String({ format: 'uuid' }), { readOnly: false }),
                ),
              }),
              { readOnly: false },
            ),
          ),
          tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { readOnly: false })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ImageSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ImageSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetImagesByIds request': {
                  $ref: '#/components/examples/Successful_GetImagesByIds_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ImageSchema))),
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
      summary: 'Get images by id for a given project iteration.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          imageIds: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 256 }),
          ),
          iterationId: Type.Optional(Type.String({ format: 'uuid' })),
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
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromPredictions request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromPredictions_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromPredictions request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromPredictions_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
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
      summary: 'Add the specified predicted images to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ImageIdCreateBatchSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          images: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Id of the image.', readOnly: false }),
                ),
                regions: Type.Optional(
                  Type.Array(
                    Type.Object({
                      height: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      left: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      tagId: Type.String({
                        format: 'uuid',
                        description: 'Id of the tag associated with this region.',
                        readOnly: false,
                      }),
                      top: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      width: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    }),
                    { readOnly: false },
                  ),
                ),
                tagIds: Type.Optional(
                  Type.Array(Type.String({ format: 'uuid' }), { readOnly: false }),
                ),
              }),
              { readOnly: false },
            ),
          ),
          tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { readOnly: false })),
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
              schema: resolver(toStandardSchemaV1(ImageRegionCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImageRegions request': {
                  $ref: '#/components/examples/Successful_CreateImageRegions_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageRegionCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImageRegions request': {
                  $ref: '#/components/examples/Successful_CreateImageRegions_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageRegionCreateSummarySchema)),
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
      summary: 'Create a set of image regions.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ImageRegionCreateBatchSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            regions: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    height: Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    imageId: Type.String({
                      format: 'uuid',
                      description: 'Id of the image.',
                      readOnly: false,
                    }),
                    left: Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    tagId: Type.String({
                      format: 'uuid',
                      description: 'Id of the tag associated with this region.',
                      readOnly: false,
                    }),
                    top: Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    width: Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  },
                  { description: 'Entry associating a region to an image.' },
                ),
                { readOnly: false },
              ),
            ),
          },
          { description: 'Batch of image region information to create.' },
        ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a set of image regions.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          regionIds: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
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
              schema: resolver(toStandardSchemaV1(SuggestedTagAndRegionQuerySchema)),
            },
            'application/xml': {
              examples: {
                'Successful QuerySuggestedImages request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImages_request',
                },
              },
              schema: resolver(toStandardSchemaV1(SuggestedTagAndRegionQuerySchema)),
            },
            'text/xml': {
              examples: {
                'Successful QuerySuggestedImages request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImages_request',
                },
              },
              schema: resolver(toStandardSchemaV1(SuggestedTagAndRegionQuerySchema)),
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
      summary:
        'Get untagged images whose suggested tags match given tags. Returns empty array if no images are found.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ iterationId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(SuggestedTagAndRegionQueryTokenSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            continuation: Type.Optional(
              Type.String({
                description:
                  'Continuation Id for database pagination. Initially null but later used to paginate.',
                readOnly: false,
              }),
            ),
            maxCount: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            session: Type.Optional(
              Type.String({
                description:
                  'SessionId for database query. Initially set to null but later used to paginate.',
                readOnly: false,
              }),
            ),
            sortBy: Type.Optional(
              Type.Union(
                [Type.Literal('UncertaintyAscending'), Type.Literal('UncertaintyDescending')],
                { description: 'OrderBy. Ordering mechanism for your results.', readOnly: false },
              ),
            ),
            tagIds: Type.Optional(
              Type.Array(Type.String({ format: 'uuid' }), {
                description: 'Existing TagIds in project to filter suggested tags on.',
                readOnly: false,
              }),
            ),
            threshold: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          {
            description:
              'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
          },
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
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Integer()))),
            },
            'application/xml': {
              examples: {
                'Successful QuerySuggestedImageCount request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImageCount_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Integer()))),
            },
            'text/xml': {
              examples: {
                'Successful QuerySuggestedImageCount request': {
                  $ref: '#/components/examples/Successful_QuerySuggestedImageCount_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Integer()))),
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
      summary:
        'Get count of images whose suggested tags match given tags and their probabilities are greater than or equal to the given threshold. Returns count as 0 if none found.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ iterationId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(TagFilterSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            tagIds: Type.Optional(
              Type.Array(Type.String({ format: 'uuid' }), {
                description: 'Existing TagIds in project to get suggested tags count for.',
                readOnly: false,
              }),
            ),
            threshold: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          {
            description:
              'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
          },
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
              schema: resolver(toStandardSchemaV1(Type.Array(ImageSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ImageSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImages request': {
                  $ref: '#/components/examples/Successful_GetTaggedImages_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ImageSchema))),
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
      summary: 'Get tagged images for a given project iteration.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterationId: Type.Optional(Type.String({ format: 'uuid' })),
          tagIds: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 }),
          ),
          orderBy: Type.Optional(Type.Union([Type.Literal('Newest'), Type.Literal('Oldest')])),
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 256,
                () => 'must be <= 256',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(Type.Integer())),
            },
            'application/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Integer())),
            },
            'text/xml': {
              examples: {
                'Successful GetTaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetTaggedImageCount_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Integer())),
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
      summary: 'Gets the number of images tagged with the provided {tagIds}.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterationId: Type.Optional(Type.String({ format: 'uuid' })),
          tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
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
              schema: resolver(toStandardSchemaV1(ImageTagCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImageTags request': {
                  $ref: '#/components/examples/Successful_CreateImageTags_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageTagCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImageTags request': {
                  $ref: '#/components/examples/Successful_CreateImageTags_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageTagCreateSummarySchema)),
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
      summary: 'Associate a set of images with a set of tags.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ImageTagCreateBatchSchema)),
    validator('form', toStandardSchemaV1(ImageTagCreateBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/images/tags',
    describeRoute({
      operationId: 'DeleteImageTags',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) } },
          description: 'Error response',
        },
      },
      summary: 'Remove a set of tags from a set of images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          imageIds: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
          tagIds: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 }),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ImageSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ImageSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImages request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImages_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ImageSchema))),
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
      summary: 'Get untagged images for a given project iteration.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterationId: Type.Optional(Type.String({ format: 'uuid' })),
          orderBy: Type.Optional(Type.Union([Type.Literal('Newest'), Type.Literal('Oldest')])),
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 256,
                () => 'must be <= 256',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(Type.Integer())),
            },
            'application/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Integer())),
            },
            'text/xml': {
              examples: {
                'Successful GetUntaggedImageCount request': {
                  $ref: '#/components/examples/Successful_GetUntaggedImageCount_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Integer())),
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
      summary: 'Gets the number of untagged images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ iterationId: Type.Optional(Type.String({ format: 'uuid' })) }),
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
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateImagesFromUrls request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromUrls_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateImagesFromUrls request': {
                  $ref: '#/components/examples/Successful_CreateImagesFromUrls_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImageCreateSummarySchema)),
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
      summary: 'Add the provided images urls to the set of training images.',
      tags: ['ImageApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ImageUrlCreateBatchSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          images: Type.Optional(
            Type.Array(
              Type.Object({
                regions: Type.Optional(
                  Type.Array(
                    Type.Object({
                      height: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      left: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      tagId: Type.String({
                        format: 'uuid',
                        description: 'Id of the tag associated with this region.',
                        readOnly: false,
                      }),
                      top: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      width: Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    }),
                    { readOnly: false },
                  ),
                ),
                tagIds: Type.Optional(
                  Type.Array(Type.String({ format: 'uuid' }), { readOnly: false }),
                ),
                url: Type.String({ description: 'Url of the image.', readOnly: false }),
              }),
              { readOnly: false },
            ),
          ),
          tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { readOnly: false })),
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
              schema: resolver(toStandardSchemaV1(ImageRegionProposalSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get region proposals for an image. Returns empty array if no proposals are found.',
      tags: ['ImageRegionProposalApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          imageId: Type.String({ format: 'uuid' }),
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
              schema: resolver(toStandardSchemaV1(Type.Array(IterationSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(IterationSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetIterations request': {
                  $ref: '#/components/examples/Successful_GetIterations_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(IterationSchema))),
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
      summary: 'Get iterations for the project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(IterationSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetIteration request': {
                  $ref: '#/components/examples/Successful_GetIteration_request',
                },
              },
              schema: resolver(toStandardSchemaV1(IterationSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetIteration request': {
                  $ref: '#/components/examples/Successful_GetIteration_request',
                },
              },
              schema: resolver(toStandardSchemaV1(IterationSchema)),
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
      summary: 'Get a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a specific iteration of a project.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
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
              schema: resolver(toStandardSchemaV1(IterationSchema)),
            },
            'application/xml': {
              examples: {
                'Successful UpdateIteration request': {
                  $ref: '#/components/examples/Successful_UpdateIteration_request',
                },
              },
              schema: resolver(toStandardSchemaV1(IterationSchema)),
            },
            'text/xml': {
              examples: {
                'Successful UpdateIteration request': {
                  $ref: '#/components/examples/Successful_UpdateIteration_request',
                },
              },
              schema: resolver(toStandardSchemaV1(IterationSchema)),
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
      summary: 'Update a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IterationSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            classificationType: Type.Optional(
              Type.Union([
                Type.Union([Type.Literal('Multiclass'), Type.Literal('Multilabel')], {
                  description: 'Gets the classification type of the project.',
                  readOnly: true,
                }),
                Type.Null(),
              ]),
            ),
            created: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Gets the time this iteration was completed.',
                readOnly: true,
              }),
            ),
            domainId: Type.Optional(
              Type.Union([
                Type.String({
                  format: 'uuid',
                  description:
                    'Get or sets a guid of the domain the iteration has been trained on.',
                  readOnly: true,
                }),
                Type.Null(),
              ]),
            ),
            exportable: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            exportableTo: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('CoreML'),
                  Type.Literal('TensorFlow'),
                  Type.Literal('DockerFile'),
                  Type.Literal('ONNX'),
                  Type.Literal('VAIDK'),
                ]),
                { description: 'A set of platforms this iteration can export to.', readOnly: true },
              ),
            ),
            id: Type.Optional(
              Type.String({
                format: 'uuid',
                description: 'Gets the id of the iteration.',
                readOnly: true,
              }),
            ),
            lastModified: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Gets the time this iteration was last modified.',
                readOnly: true,
              }),
            ),
            name: Type.String({
              description: 'Gets or sets the name of the iteration.',
              readOnly: false,
            }),
            originalPublishResourceId: Type.Optional(
              Type.String({
                description: 'Resource Provider Id this iteration was originally published to.',
                readOnly: true,
              }),
            ),
            projectId: Type.Optional(
              Type.String({
                format: 'uuid',
                description: 'Gets the project id of the iteration.',
                readOnly: true,
              }),
            ),
            publishName: Type.Optional(
              Type.String({ description: 'Name of the published model.', readOnly: true }),
            ),
            reservedBudgetInHours: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            status: Type.Optional(
              Type.String({ description: 'Gets the current iteration status.', readOnly: true }),
            ),
            trainedAt: Type.Optional(
              Type.Union([
                Type.String({
                  format: 'date-time',
                  description: 'Gets the time this iteration was last modified.',
                  readOnly: true,
                }),
                Type.Null(),
              ]),
            ),
            trainingTimeInMinutes: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            trainingType: Type.Optional(
              Type.Union([Type.Literal('Regular'), Type.Literal('Advanced')], {
                description: 'Gets the training type of the iteration.',
                readOnly: true,
              }),
            ),
          },
          { description: 'Iteration model to be sent over JSON.' },
        ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ExportSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ExportSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetExports request': {
                  $ref: '#/components/examples/Successful_GetExports_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ExportSchema))),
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
      summary: 'Get the list of exports for a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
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
              schema: resolver(toStandardSchemaV1(ExportSchema)),
            },
            'application/xml': {
              examples: {
                'Successful ExportIteration request': {
                  $ref: '#/components/examples/Successful_ExportIteration_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ExportSchema)),
            },
            'text/xml': {
              examples: {
                'Successful ExportIteration request': {
                  $ref: '#/components/examples/Successful_ExportIteration_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ExportSchema)),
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
      summary: 'Export a trained iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          platform: Type.Union([
            Type.Literal('CoreML'),
            Type.Literal('TensorFlow'),
            Type.Literal('DockerFile'),
            Type.Literal('ONNX'),
            Type.Literal('VAIDK'),
          ]),
          flavor: Type.Optional(
            Type.Union([
              Type.Literal('Linux'),
              Type.Literal('Windows'),
              Type.Literal('ONNX10'),
              Type.Literal('ONNX12'),
              Type.Literal('ARM'),
              Type.Literal('TensorFlowNormal'),
              Type.Literal('TensorFlowLite'),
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
              schema: resolver(toStandardSchemaV1(IterationPerformanceSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetIterationPerformance request': {
                  $ref: '#/components/examples/Successful_GetIterationPerformance_request',
                },
              },
              schema: resolver(toStandardSchemaV1(IterationPerformanceSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetIterationPerformance request': {
                  $ref: '#/components/examples/Successful_GetIterationPerformance_request',
                },
              },
              schema: resolver(toStandardSchemaV1(IterationPerformanceSchema)),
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
      summary: 'Get detailed performance information about an iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          overlapThreshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ImagePerformanceSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ImagePerformanceSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformances request': {
                  $ref: '#/components/examples/Successful_GetImagePerformances_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ImagePerformanceSchema))),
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
      summary: 'Get image with its prediction for a given project iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tagIds: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 }),
          ),
          orderBy: Type.Optional(Type.Union([Type.Literal('Newest'), Type.Literal('Oldest')])),
          take: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 256,
                () => 'must be <= 256',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(Type.Integer())),
            },
            'application/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Integer())),
            },
            'text/xml': {
              examples: {
                'Successful GetImagePerformanceCount request': {
                  $ref: '#/components/examples/Successful_GetImagePerformanceCount_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Integer())),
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
      summary:
        'Gets the number of images tagged with the provided {tagIds} that have prediction results from\r\ntraining for the provided iteration {iterationId}.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) }),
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
              schema: resolver(toStandardSchemaV1(Type.Boolean())),
            },
            'application/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Boolean())),
            },
            'text/xml': {
              examples: {
                'Successful PublishIteration request': {
                  $ref: '#/components/examples/Successful_PublishIteration_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Boolean())),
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
      summary: 'Publish a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ publishName: Type.String(), predictionId: Type.String() })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) } },
          description: 'Error response',
        },
      },
      summary: 'Unpublish a specific iteration.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          iterationId: Type.String({ format: 'uuid' }),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a set of predicted images and their associated prediction results.',
      tags: ['PredictionsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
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
              schema: resolver(toStandardSchemaV1(PredictionQueryResultSchema)),
            },
            'application/xml': {
              examples: {
                'Successful QueryPredictions request': {
                  $ref: '#/components/examples/Successful_QueryPredictions_request',
                },
              },
              schema: resolver(toStandardSchemaV1(PredictionQueryResultSchema)),
            },
            'text/xml': {
              examples: {
                'Successful QueryPredictions request': {
                  $ref: '#/components/examples/Successful_QueryPredictions_request',
                },
              },
              schema: resolver(toStandardSchemaV1(PredictionQueryResultSchema)),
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
      summary: 'Get images that were sent to your prediction endpoint.',
      tags: ['PredictionsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PredictionQueryTokenSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          application: Type.Optional(Type.String({ readOnly: false })),
          continuation: Type.Optional(Type.String({ readOnly: false })),
          endTime: Type.Optional(
            Type.Union([Type.String({ format: 'date-time', readOnly: false }), Type.Null()]),
          ),
          iterationId: Type.Optional(
            Type.Union([Type.String({ format: 'uuid', readOnly: false }), Type.Null()]),
          ),
          maxCount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orderBy: Type.Optional(
            Type.Union(
              [Type.Literal('Newest'), Type.Literal('Oldest'), Type.Literal('Suggested')],
              { readOnly: false },
            ),
          ),
          session: Type.Optional(Type.String({ readOnly: false })),
          startTime: Type.Optional(
            Type.Union([Type.String({ format: 'date-time', readOnly: false }), Type.Null()]),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.String({ format: 'uuid', readOnly: false })),
                maxThreshold: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                minThreshold: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
              { readOnly: false },
            ),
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
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful QuickTestImage request': {
                  $ref: '#/components/examples/Successful_QuickTestImage_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful QuickTestImage request': {
                  $ref: '#/components/examples/Successful_QuickTestImage_request',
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
      summary: 'Quick test an image.',
      tags: ['PredictionsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterationId: Type.Optional(Type.String({ format: 'uuid' })),
          store: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          imageData: Type.String({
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
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'application/xml': {
              examples: {
                'Successful QuickTestImageUrl request': {
                  $ref: '#/components/examples/Successful_QuickTestImageUrl_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ImagePredictionSchema)),
            },
            'text/xml': {
              examples: {
                'Successful QuickTestImageUrl request': {
                  $ref: '#/components/examples/Successful_QuickTestImageUrl_request',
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
      summary: 'Quick test an image url.',
      tags: ['PredictionsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterationId: Type.Optional(Type.String({ format: 'uuid' })),
          store: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ImageUrlSchema)),
    validator('form', toStandardSchemaV1(ImageUrlSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetTags request': {
                  $ref: '#/components/examples/Successful_GetTags_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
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
      summary: 'Get the tags for a given project and iteration.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ iterationId: Type.Optional(Type.String({ format: 'uuid' })) }),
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
              schema: resolver(toStandardSchemaV1(TagSchema)),
            },
            'application/xml': {
              examples: {
                'Successful CreateTag request': {
                  $ref: '#/components/examples/Successful_CreateTag_request',
                },
              },
              schema: resolver(toStandardSchemaV1(TagSchema)),
            },
            'text/xml': {
              examples: {
                'Successful CreateTag request': {
                  $ref: '#/components/examples/Successful_CreateTag_request',
                },
              },
              schema: resolver(toStandardSchemaV1(TagSchema)),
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
      summary: 'Create a tag for the project.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          description: Type.Optional(Type.String()),
          type: Type.Optional(Type.Union([Type.Literal('Regular'), Type.Literal('Negative')])),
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
              schema: resolver(toStandardSchemaV1(TagSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetTag request': {
                  $ref: '#/components/examples/Successful_GetTag_request',
                },
              },
              schema: resolver(toStandardSchemaV1(TagSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetTag request': {
                  $ref: '#/components/examples/Successful_GetTag_request',
                },
              },
              schema: resolver(toStandardSchemaV1(TagSchema)),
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
      summary: 'Get information about a specific tag.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          tagId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ iterationId: Type.Optional(Type.String({ format: 'uuid' })) }),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) } },
          description: 'Error response',
        },
      },
      summary: 'Delete a tag from the project.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          tagId: Type.String({ format: 'uuid' }),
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
              schema: resolver(toStandardSchemaV1(TagSchema)),
            },
            'application/xml': {
              examples: {
                'Successful UpdateTag request': {
                  $ref: '#/components/examples/Successful_UpdateTag_request',
                },
              },
              schema: resolver(toStandardSchemaV1(TagSchema)),
            },
            'text/xml': {
              examples: {
                'Successful UpdateTag request': {
                  $ref: '#/components/examples/Successful_UpdateTag_request',
                },
              },
              schema: resolver(toStandardSchemaV1(TagSchema)),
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
      summary: 'Update a tag.',
      tags: ['TagsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          tagId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TagSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            description: Type.Union([
              Type.String({
                description: 'Gets or sets the description of the tag.',
                readOnly: false,
              }),
              Type.Null(),
            ]),
            id: Type.Optional(
              Type.String({ format: 'uuid', description: 'Gets the Tag ID.', readOnly: true }),
            ),
            imageCount: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            name: Type.String({
              description: 'Gets or sets the name of the tag.',
              readOnly: false,
            }),
            type: Type.Union([Type.Literal('Regular'), Type.Literal('Negative')], {
              description: 'Gets or sets the type of the tag.',
              readOnly: false,
            }),
          },
          { description: 'Represents a Tag.' },
        ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(SuggestedTagAndRegionSchema))),
            },
            'application/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(SuggestedTagAndRegionSchema))),
            },
            'text/xml': {
              examples: {
                'Successful SuggestTagsAndRegions request': {
                  $ref: '#/components/examples/Successful_SuggestTagsAndRegions_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(SuggestedTagAndRegionSchema))),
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
      summary:
        'Suggest tags and regions for an array/batch of untagged images. Returns empty array if no tags are found.',
      tags: ['SuggestTagsAndRegionsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterationId: Type.String({ format: 'uuid' }),
          imageIds: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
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
              schema: resolver(toStandardSchemaV1(IterationSchema)),
            },
            'application/xml': {
              examples: {
                'Successful TrainProject request': {
                  $ref: '#/components/examples/Successful_TrainProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(IterationSchema)),
            },
            'text/xml': {
              examples: {
                'Successful TrainProject request': {
                  $ref: '#/components/examples/Successful_TrainProject_request',
                },
              },
              schema: resolver(toStandardSchemaV1(IterationSchema)),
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
      summary: 'Queues project for training.',
      tags: ['ProjectApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          trainingType: Type.Optional(
            Type.Union([Type.Literal('Regular'), Type.Literal('Advanced')]),
          ),
          reservedBudgetInHours: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          forceTrain: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          notificationEmailAddress: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TrainingParametersSchema)),
    validator('form', toStandardSchemaV1(TrainingParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
