import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/projects/import', sValidator('query', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/projects/:projectId', sValidator('param', z.object({ projectId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/projects/:projectId', sValidator('param', z.object({ projectId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/projects/:projectId',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', ProjectSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', ImageFileCreateBatchSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', ImageIdCreateBatchSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', ImageRegionCreateBatchSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('query', z.object({ iterationId: z.uuid() })),
    sValidator('json', SuggestedTagAndRegionQueryTokenSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('query', z.object({ iterationId: z.uuid() })),
    sValidator('json', TagFilterSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', ImageTagCreateBatchSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('query', z.object({ iterationId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/images/urls',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', ImageUrlCreateBatchSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid(), imageId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations',
    sValidator('param', z.object({ projectId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/iterations/:iterationId',
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId',
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId/iterations/:iterationId',
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    sValidator('json', IterationSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/iterations/:iterationId/export',
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    sValidator('query', z.object({ publishName: z.string(), predictionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/iterations/:iterationId/publish',
    sValidator('param', z.object({ projectId: z.uuid(), iterationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/predictions',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', PredictionQueryTokenSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        iterationId: z.uuid().exactOptional(),
        store: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        iterationId: z.uuid().exactOptional(),
        store: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('json', ImageUrlSchema),
    sValidator('form', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/tags',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('query', z.object({ iterationId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tags',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid(), tagId: z.uuid() })),
    sValidator('query', z.object({ iterationId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/tags/:tagId',
    sValidator('param', z.object({ projectId: z.uuid(), tagId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId/tags/:tagId',
    sValidator('param', z.object({ projectId: z.uuid(), tagId: z.uuid() })),
    sValidator('json', TagSchema),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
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
    sValidator('json', TrainingParametersSchema),
    sValidator(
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
