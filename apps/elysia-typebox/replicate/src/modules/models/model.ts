import { t, type UnwrapSchema } from 'elysia'

export const ModelsModel = {
  modelsListQuery: t.Object({
    sort_by: t.Optional(
      t.UnionEnum(['model_created_at', 'latest_version_created_at'], {
        default: 'latest_version_created_at',
      }),
    ),
    sort_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  modelsCreateBody: t.Object({
    cover_image_url: t.Optional(
      t.String({ description: "A URL for the model's cover image. This should be an image file." }),
    ),
    description: t.Optional(
      t.String({
        example: 'Detect hot dogs in images',
        description: 'A description of the model.',
      }),
    ),
    github_url: t.Optional(
      t.String({
        example: 'https://github.com/alice/hot-dog-detector',
        description: "A URL for the model's source code on GitHub.",
      }),
    ),
    hardware: t.String({
      example: 'cpu',
      description:
        'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
    }),
    license_url: t.Optional(t.String({ description: "A URL for the model's license." })),
    name: t.String({
      example: 'hot-dog-detector',
      description:
        'The name of the model. This must be unique among all models owned by the user or organization.',
    }),
    owner: t.String({
      example: 'alice',
      description:
        'The name of the user or organization that will own the model. This must be the same as the user or organization that is making the API request. In other words, the API token used in the request must belong to this user or organization.',
    }),
    paper_url: t.Optional(
      t.String({
        example: 'https://arxiv.org/abs/2504.17639',
        description: "A URL for the model's paper.",
      }),
    ),
    visibility: t.UnionEnum(['public', 'private'], {
      example: 'public',
      description:
        'Whether the model should be public or private. A public model can be viewed and run by anyone, whereas a private model can be viewed and run only by the user or organization members that own the model.',
      default: undefined,
    }),
  }),
  modelsGetParams: t.Object({ model_owner: t.String(), model_name: t.String() }),
  modelsDeleteParams: t.Object({ model_owner: t.String(), model_name: t.String() }),
  modelsUpdateParams: t.Object({ model_owner: t.String(), model_name: t.String() }),
  modelsUpdateBody: t.Object({
    description: t.Optional(
      t.String({
        example: 'Detect hot dogs in images',
        description: 'A description of the model.',
      }),
    ),
    github_url: t.Optional(
      t.String({
        example: 'https://github.com/alice/hot-dog-detector',
        description: "A URL for the model's source code on GitHub.",
      }),
    ),
    license_url: t.Optional(t.String({ description: "A URL for the model's license." })),
    paper_url: t.Optional(
      t.String({
        example: 'https://arxiv.org/abs/2504.17639',
        description: "A URL for the model's paper.",
      }),
    ),
    readme: t.Optional(
      t.String({
        example: '# Updated README\n\nNew content here',
        description: 'The README content of the model.',
      }),
    ),
    weights_url: t.Optional(
      t.String({
        example: 'https://huggingface.co/alice/hot-dog-detector',
        description: "A URL for the model's weights.",
      }),
    ),
  }),
  modelsExamplesListParams: t.Object({ model_owner: t.String(), model_name: t.String() }),
  modelsPredictionsCreateParams: t.Object({ model_owner: t.String(), model_name: t.String() }),
  modelsPredictionsCreateHeaders: t.Object({
    prefer: t.Optional(t.String({ pattern: '^wait(=([1-9]|[1-9][0-9]|60))?$', example: 'wait=5' })),
    'cancel-after': t.Optional(t.String({ example: '5m' })),
  }),
  modelsReadmeGetParams: t.Object({ model_owner: t.String(), model_name: t.String() }),
  modelsVersionsListParams: t.Object({ model_owner: t.String(), model_name: t.String() }),
  modelsVersionsGetParams: t.Object({
    model_owner: t.String(),
    model_name: t.String(),
    version_id: t.String(),
  }),
  modelsVersionsDeleteParams: t.Object({
    model_owner: t.String(),
    model_name: t.String(),
    version_id: t.String(),
  }),
  trainingsCreateParams: t.Object({
    model_owner: t.String(),
    model_name: t.String(),
    version_id: t.String(),
  }),
} as const

export type ModelsModel = { [k in keyof typeof ModelsModel]: UnwrapSchema<(typeof ModelsModel)[k]> }
