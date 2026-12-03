import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SchemasPredictionRequestSchema, SchemasTrainingRequestSchema } from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    tbValidator(
      'query',
      Type.Object({
        sort_by: Type.Optional(
          Type.Union(
            [Type.Literal('model_created_at'), Type.Literal('latest_version_created_at')],
            { default: 'latest_version_created_at' },
          ),
        ),
        sort_direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    tbValidator(
      'json',
      Type.Object({
        cover_image_url: Type.Optional(
          Type.String({
            description: "A URL for the model's cover image. This should be an image file.",
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'A description of the model.',
            examples: ['Detect hot dogs in images'],
          }),
        ),
        github_url: Type.Optional(
          Type.String({
            description: "A URL for the model's source code on GitHub.",
            examples: ['https://github.com/alice/hot-dog-detector'],
          }),
        ),
        hardware: Type.String({
          description:
            'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
          examples: ['cpu'],
        }),
        license_url: Type.Optional(Type.String({ description: "A URL for the model's license." })),
        name: Type.String({
          description:
            'The name of the model. This must be unique among all models owned by the user or organization.',
          examples: ['hot-dog-detector'],
        }),
        owner: Type.String({
          description:
            'The name of the user or organization that will own the model. This must be the same as the user or organization that is making the API request. In other words, the API token used in the request must belong to this user or organization.',
          examples: ['alice'],
        }),
        paper_url: Type.Optional(
          Type.String({
            description: "A URL for the model's paper.",
            examples: ['https://arxiv.org/abs/2504.17639'],
          }),
        ),
        visibility: Type.Union([Type.Literal('public'), Type.Literal('private')], {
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
    tbValidator('param', Type.Object({ model_owner: Type.String(), model_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name',
    tbValidator('param', Type.Object({ model_owner: Type.String(), model_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:model_owner/:model_name',
    tbValidator('param', Type.Object({ model_owner: Type.String(), model_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            description: 'A description of the model.',
            examples: ['Detect hot dogs in images'],
          }),
        ),
        github_url: Type.Optional(
          Type.String({
            description: "A URL for the model's source code on GitHub.",
            examples: ['https://github.com/alice/hot-dog-detector'],
          }),
        ),
        license_url: Type.Optional(Type.String({ description: "A URL for the model's license." })),
        paper_url: Type.Optional(
          Type.String({
            description: "A URL for the model's paper.",
            examples: ['https://arxiv.org/abs/2504.17639'],
          }),
        ),
        readme: Type.Optional(
          Type.String({
            description: 'The README content of the model.',
            examples: ['# Updated README\n\nNew content here'],
          }),
        ),
        weights_url: Type.Optional(
          Type.String({
            description: "A URL for the model's weights.",
            examples: ['https://huggingface.co/alice/hot-dog-detector'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/examples',
    tbValidator('param', Type.Object({ model_owner: Type.String(), model_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/predictions',
    tbValidator('param', Type.Object({ model_owner: Type.String(), model_name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        prefer: Type.Optional(
          Type.String({ pattern: '^wait(=([1-9]|[1-9][0-9]|60))?$', examples: ['wait=5'] }),
        ),
        'cancel-after': Type.Optional(Type.String({ examples: ['5m'] })),
      }),
    ),
    tbValidator('json', SchemasPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/readme',
    tbValidator('param', Type.Object({ model_owner: Type.String(), model_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions',
    tbValidator('param', Type.Object({ model_owner: Type.String(), model_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        model_owner: Type.String(),
        model_name: Type.String(),
        version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        model_owner: Type.String(),
        model_name: Type.String(),
        version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/versions/:version_id/trainings',
    tbValidator(
      'param',
      Type.Object({
        model_owner: Type.String(),
        model_name: Type.String(),
        version_id: Type.String(),
      }),
    ),
    tbValidator('json', SchemasTrainingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
