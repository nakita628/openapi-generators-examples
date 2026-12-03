import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ImageFileCreateBatchSchema,
  ImageIdCreateBatchSchema,
  ImageRegionCreateBatchSchema,
  ImageTagCreateBatchSchema,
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/projects/import', tbValidator('query', Type.Object({ token: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ProjectSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/export',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        tagIds: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        imageData: Type.String({
          description:
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/images',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/files',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ImageFileCreateBatchSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/id',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        imageIds: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 256 }),
        ),
        iterationId: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/predictions',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ImageIdCreateBatchSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/regions',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ImageRegionCreateBatchSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          regions: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  height: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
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
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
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
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  width: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/images/regions',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        regionIds: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/suggested',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ iterationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SuggestedTagAndRegionQueryTokenSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/suggested/count',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ iterationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', TagFilterSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/tagged',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/tagged/count',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        iterationId: Type.Optional(Type.String({ format: 'uuid' })),
        tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/tags',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ImageTagCreateBatchSchema),
    tbValidator('form', ImageTagCreateBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/images/tags',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        imageIds: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
        tagIds: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 20 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/untagged',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/images/untagged/count',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ iterationId: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/urls',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ImageUrlCreateBatchSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/:imageId/regionproposals',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        imageId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId/iterations/:iterationId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', IterationSchema),
    tbValidator(
      'form',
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
                description: 'Get or sets a guid of the domain the iteration has been trained on.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/export',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/iterations/:iterationId/export',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance/images',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId/performance/images/count',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/iterations/:iterationId/publish',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('query', Type.Object({ publishName: Type.String(), predictionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId/publish',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        iterationId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/predictions',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/predictions/query',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PredictionQueryTokenSchema),
    tbValidator(
      'form',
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
          Type.Union([Type.Literal('Newest'), Type.Literal('Oldest'), Type.Literal('Suggested')], {
            readOnly: false,
          }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/quicktest/image',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    tbValidator(
      'form',
      Type.Object({
        imageData: Type.String({
          description:
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/quicktest/url',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    tbValidator('json', ImageUrlSchema),
    tbValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/tags',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ iterationId: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tags',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        description: Type.Optional(Type.String()),
        type: Type.Optional(Type.Union([Type.Literal('Regular'), Type.Literal('Negative')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/tags/:tagId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        tagId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ iterationId: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/tags/:tagId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        tagId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId/tags/:tagId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        tagId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', TagSchema),
    tbValidator(
      'form',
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
          name: Type.String({ description: 'Gets or sets the name of the tag.', readOnly: false }),
          type: Type.Union([Type.Literal('Regular'), Type.Literal('Negative')], {
            description: 'Gets or sets the type of the tag.',
            readOnly: false,
          }),
        },
        { description: 'Represents a Tag.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tagsandregions/suggestions',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        iterationId: Type.String({ format: 'uuid' }),
        imageIds: Type.Array(Type.String({ format: 'uuid' }), { minItems: 0, maxItems: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/train',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    tbValidator('json', TrainingParametersSchema),
    tbValidator('form', TrainingParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
