import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .post('/projects/import', sValidator('query', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/projects/:projectId', sValidator('param', type({ projectId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/projects/:projectId',
    sValidator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', ProjectSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'tagIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        ),
      }),
    ),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', ImageFileCreateBatchSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', ImageIdCreateBatchSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', ImageRegionCreateBatchSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('query', type({ iterationId: 'string.uuid' })),
    sValidator('json', SuggestedTagAndRegionQueryTokenSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('query', type({ iterationId: 'string.uuid' })),
    sValidator('json', TagFilterSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', ImageTagCreateBatchSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('query', type({ 'iterationId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/urls',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', ImageUrlCreateBatchSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid', imageId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations',
    sValidator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId',
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId',
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId/iterations/:iterationId',
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    sValidator('json', IterationSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/iterations/:iterationId/export',
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    sValidator('query', type({ publishName: 'string', predictionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId/publish',
    sValidator('param', type({ projectId: 'string.uuid', iterationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/predictions',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', PredictionQueryTokenSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'iterationId?': 'string.uuid',
        'store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'iterationId?': 'string.uuid',
        'store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/tags',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('query', type({ 'iterationId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tags',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({ name: 'string', 'description?': 'string', 'type?': "'Regular' | 'Negative'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/tags/:tagId',
    sValidator('param', type({ projectId: 'string.uuid', tagId: 'string.uuid' })),
    sValidator('query', type({ 'iterationId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/tags/:tagId',
    sValidator('param', type({ projectId: 'string.uuid', tagId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId/tags/:tagId',
    sValidator('param', type({ projectId: 'string.uuid', tagId: 'string.uuid' })),
    sValidator('json', TagSchema),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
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
    sValidator('json', TrainingParametersSchema),
    sValidator(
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
