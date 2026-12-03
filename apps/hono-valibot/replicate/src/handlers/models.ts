import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SchemasPredictionRequestSchema, SchemasTrainingRequestSchema } from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    sValidator(
      'query',
      v.object({
        sort_by: v.optional(
          v.picklist(['model_created_at', 'latest_version_created_at']),
          'latest_version_created_at',
        ),
        sort_direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    sValidator(
      'json',
      v.object({
        cover_image_url: v.optional(
          v.pipe(
            v.string(),
            v.description("A URL for the model's cover image. This should be an image file."),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the model.'),
            v.metadata({ examples: ['Detect hot dogs in images'] }),
          ),
        ),
        github_url: v.optional(
          v.pipe(
            v.string(),
            v.description("A URL for the model's source code on GitHub."),
            v.metadata({ examples: ['https://github.com/alice/hot-dog-detector'] }),
          ),
        ),
        hardware: v.pipe(
          v.string(),
          v.description(
            'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          ),
          v.metadata({ examples: ['cpu'] }),
        ),
        license_url: v.optional(
          v.pipe(v.string(), v.description("A URL for the model's license.")),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the model. This must be unique among all models owned by the user or organization.',
          ),
          v.metadata({ examples: ['hot-dog-detector'] }),
        ),
        owner: v.pipe(
          v.string(),
          v.description(
            'The name of the user or organization that will own the model. This must be the same as the user or organization that is making the API request. In other words, the API token used in the request must belong to this user or organization.',
          ),
          v.metadata({ examples: ['alice'] }),
        ),
        paper_url: v.optional(
          v.pipe(
            v.string(),
            v.description("A URL for the model's paper."),
            v.metadata({ examples: ['https://arxiv.org/abs/2504.17639'] }),
          ),
        ),
        visibility: v.pipe(
          v.picklist(['public', 'private']),
          v.description(
            'Whether the model should be public or private. A public model can be viewed and run by anyone, whereas a private model can be viewed and run only by the user or organization members that own the model.',
          ),
          v.metadata({ examples: ['public'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name',
    sValidator('param', v.object({ model_owner: v.string(), model_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name',
    sValidator('param', v.object({ model_owner: v.string(), model_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:model_owner/:model_name',
    sValidator('param', v.object({ model_owner: v.string(), model_name: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('A description of the model.'),
            v.metadata({ examples: ['Detect hot dogs in images'] }),
          ),
          github_url: v.pipe(
            v.string(),
            v.description("A URL for the model's source code on GitHub."),
            v.metadata({ examples: ['https://github.com/alice/hot-dog-detector'] }),
          ),
          license_url: v.pipe(v.string(), v.description("A URL for the model's license.")),
          paper_url: v.pipe(
            v.string(),
            v.description("A URL for the model's paper."),
            v.metadata({ examples: ['https://arxiv.org/abs/2504.17639'] }),
          ),
          readme: v.pipe(
            v.string(),
            v.description('The README content of the model.'),
            v.metadata({ examples: ['# Updated README\n\nNew content here'] }),
          ),
          weights_url: v.pipe(
            v.string(),
            v.description("A URL for the model's weights."),
            v.metadata({ examples: ['https://huggingface.co/alice/hot-dog-detector'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/examples',
    sValidator('param', v.object({ model_owner: v.string(), model_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/predictions',
    sValidator('param', v.object({ model_owner: v.string(), model_name: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          prefer: v.pipe(
            v.pipe(v.string(), v.regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)),
            v.metadata({ examples: ['wait=5'] }),
          ),
          'cancel-after': v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
        }),
      ),
    ),
    sValidator('json', SchemasPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/readme',
    sValidator('param', v.object({ model_owner: v.string(), model_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions',
    sValidator('param', v.object({ model_owner: v.string(), model_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions/:version_id',
    sValidator(
      'param',
      v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name/versions/:version_id',
    sValidator(
      'param',
      v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/versions/:version_id/trainings',
    sValidator(
      'param',
      v.object({ model_owner: v.string(), model_name: v.string(), version_id: v.string() }),
    ),
    sValidator('json', SchemasTrainingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
