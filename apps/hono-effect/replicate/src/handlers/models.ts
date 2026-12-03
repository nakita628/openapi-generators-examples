import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { SchemasPredictionRequestSchema, SchemasTrainingRequestSchema } from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.Literals(['model_created_at', 'latest_version_created_at']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('latest_version_created_at')),
          ),
          sort_direction: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cover_image_url: Schema.optionalKey(
            Schema.String.annotate({
              description: "A URL for the model's cover image. This should be an image file.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the model.',
              jsonSchemaExamples: ['Detect hot dogs in images'],
            }),
          ),
          github_url: Schema.optionalKey(
            Schema.String.annotate({
              description: "A URL for the model's source code on GitHub.",
              jsonSchemaExamples: ['https://github.com/alice/hot-dog-detector'],
            }),
          ),
          hardware: Schema.String.annotate({
            description:
              'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
            jsonSchemaExamples: ['cpu'],
          }),
          license_url: Schema.optionalKey(
            Schema.String.annotate({ description: "A URL for the model's license." }),
          ),
          name: Schema.String.annotate({
            description:
              'The name of the model. This must be unique among all models owned by the user or organization.',
            jsonSchemaExamples: ['hot-dog-detector'],
          }),
          owner: Schema.String.annotate({
            description:
              'The name of the user or organization that will own the model. This must be the same as the user or organization that is making the API request. In other words, the API token used in the request must belong to this user or organization.',
            jsonSchemaExamples: ['alice'],
          }),
          paper_url: Schema.optionalKey(
            Schema.String.annotate({
              description: "A URL for the model's paper.",
              jsonSchemaExamples: ['https://arxiv.org/abs/2504.17639'],
            }),
          ),
          visibility: Schema.Literals(['public', 'private']).annotate({
            description:
              'Whether the model should be public or private. A public model can be viewed and run by anyone, whereas a private model can be viewed and run only by the user or organization members that own the model.',
            jsonSchemaExamples: ['public'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ model_owner: Schema.String, model_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ model_owner: Schema.String, model_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:model_owner/:model_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ model_owner: Schema.String, model_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the model.',
              jsonSchemaExamples: ['Detect hot dogs in images'],
            }),
          ),
          github_url: Schema.optionalKey(
            Schema.String.annotate({
              description: "A URL for the model's source code on GitHub.",
              jsonSchemaExamples: ['https://github.com/alice/hot-dog-detector'],
            }),
          ),
          license_url: Schema.optionalKey(
            Schema.String.annotate({ description: "A URL for the model's license." }),
          ),
          paper_url: Schema.optionalKey(
            Schema.String.annotate({
              description: "A URL for the model's paper.",
              jsonSchemaExamples: ['https://arxiv.org/abs/2504.17639'],
            }),
          ),
          readme: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The README content of the model.',
              jsonSchemaExamples: ['# Updated README\n\nNew content here'],
            }),
          ),
          weights_url: Schema.optionalKey(
            Schema.String.annotate({
              description: "A URL for the model's weights.",
              jsonSchemaExamples: ['https://huggingface.co/alice/hot-dog-detector'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/examples',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ model_owner: Schema.String, model_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/predictions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ model_owner: Schema.String, model_name: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^wait(=([1-9]|[1-9][0-9]|60))?$/)).annotate({
              jsonSchemaExamples: ['wait=5'],
            }),
          ),
          'cancel-after': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5m'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchemasPredictionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/readme',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ model_owner: Schema.String, model_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ model_owner: Schema.String, model_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions/:version_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_owner: Schema.String,
          model_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name/versions/:version_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_owner: Schema.String,
          model_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/versions/:version_id/trainings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_owner: Schema.String,
          model_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchemasTrainingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
