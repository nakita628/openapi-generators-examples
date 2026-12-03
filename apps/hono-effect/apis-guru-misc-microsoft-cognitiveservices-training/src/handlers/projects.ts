import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ImageFileCreateBatchSchema,
  ImageIdCreateBatchSchema,
  ImageRegionCreateBatchSchema,
  ImageTagCreateBatchSchema,
  ImageTagCreateEntrySchema,
  ImageUrlSchema,
  ImageUrlCreateBatchSchema,
  IterationSchema,
  PredictionQueryTokenSchema,
  ProjectSchema,
  SuggestedTagAndRegionQueryTokenSchema,
  TagSchema,
  TagFilterSchema,
  TrainingParametersSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get('/projects', (c) => { throw new Error('Not implemented') })
  .post(
    '/projects',
    sValidator(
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
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectSchema)),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ImageFileCreateBatchSchema)),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ImageIdCreateBatchSchema)),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ImageRegionCreateBatchSchema)),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SuggestedTagAndRegionQueryTokenSchema)),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagFilterSchema)),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ImageTagCreateBatchSchema)),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/urls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ImageUrlCreateBatchSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IterationSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ publishName: Schema.String, predictionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId/publish',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PredictionQueryTokenSchema)),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
    sValidator('form', Schema.toStandardSchemaV1(ImageUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tagId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/tags/:tagId',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tagId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TagSchema)),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(TrainingParametersSchema)),
    sValidator(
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
