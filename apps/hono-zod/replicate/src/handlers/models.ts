import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SchemasPredictionRequestSchema, SchemasTrainingRequestSchema } from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    sValidator(
      'query',
      z.object({
        sort_by: z
          .enum(['model_created_at', 'latest_version_created_at'])
          .default('latest_version_created_at')
          .exactOptional(),
        sort_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    sValidator(
      'json',
      z.object({
        cover_image_url: z
          .string()
          .meta({ description: "A URL for the model's cover image. This should be an image file." })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'A description of the model.',
            examples: ['Detect hot dogs in images'],
          })
          .exactOptional(),
        github_url: z
          .string()
          .meta({
            description: "A URL for the model's source code on GitHub.",
            examples: ['https://github.com/alice/hot-dog-detector'],
          })
          .exactOptional(),
        hardware: z
          .string()
          .meta({
            description:
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
            examples: ['cpu'],
          }),
        license_url: z
          .string()
          .meta({ description: "A URL for the model's license." })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the model. This must be unique among all models owned by the user or organization.',
            examples: ['hot-dog-detector'],
          }),
        owner: z
          .string()
          .meta({
            description:
              'The name of the user or organization that will own the model. This must be the same as the user or organization that is making the API request. In other words, the API token used in the request must belong to this user or organization.',
            examples: ['alice'],
          }),
        paper_url: z
          .string()
          .meta({
            description: "A URL for the model's paper.",
            examples: ['https://arxiv.org/abs/2504.17639'],
          })
          .exactOptional(),
        visibility: z
          .enum(['public', 'private'])
          .meta({
            description:
              'Whether the model should be public or private. A public model can be viewed and run by anyone, whereas a private model can be viewed and run only by the user or organization members that own the model.',
            examples: ['public'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name',
    sValidator('param', z.object({ model_owner: z.string(), model_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name',
    sValidator('param', z.object({ model_owner: z.string(), model_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:model_owner/:model_name',
    sValidator('param', z.object({ model_owner: z.string(), model_name: z.string() })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({
            description: 'A description of the model.',
            examples: ['Detect hot dogs in images'],
          })
          .exactOptional(),
        github_url: z
          .string()
          .meta({
            description: "A URL for the model's source code on GitHub.",
            examples: ['https://github.com/alice/hot-dog-detector'],
          })
          .exactOptional(),
        license_url: z
          .string()
          .meta({ description: "A URL for the model's license." })
          .exactOptional(),
        paper_url: z
          .string()
          .meta({
            description: "A URL for the model's paper.",
            examples: ['https://arxiv.org/abs/2504.17639'],
          })
          .exactOptional(),
        readme: z
          .string()
          .meta({
            description: 'The README content of the model.',
            examples: ['# Updated README\n\nNew content here'],
          })
          .exactOptional(),
        weights_url: z
          .string()
          .meta({
            description: "A URL for the model's weights.",
            examples: ['https://huggingface.co/alice/hot-dog-detector'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/examples',
    sValidator('param', z.object({ model_owner: z.string(), model_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/predictions',
    sValidator('param', z.object({ model_owner: z.string(), model_name: z.string() })),
    sValidator(
      'header',
      z.object({
        prefer: z
          .string()
          .regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)
          .meta({ examples: ['wait=5'] })
          .exactOptional(),
        'cancel-after': z
          .string()
          .meta({ examples: ['5m'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SchemasPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/readme',
    sValidator('param', z.object({ model_owner: z.string(), model_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions',
    sValidator('param', z.object({ model_owner: z.string(), model_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions/:version_id',
    sValidator(
      'param',
      z.object({ model_owner: z.string(), model_name: z.string(), version_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name/versions/:version_id',
    sValidator(
      'param',
      z.object({ model_owner: z.string(), model_name: z.string(), version_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/versions/:version_id/trainings',
    sValidator(
      'param',
      z.object({ model_owner: z.string(), model_name: z.string(), version_id: z.string() }),
    ),
    sValidator('json', SchemasTrainingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
