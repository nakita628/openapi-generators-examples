import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SchemasPredictionRequestSchema, SchemasTrainingRequestSchema } from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    sValidator(
      'query',
      type({
        'sort_by?': "'model_created_at' | 'latest_version_created_at'",
        'sort_direction?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    sValidator(
      'json',
      type({
        'cover_image_url?': type('string').describe(
          "A URL for the model's cover image. This should be an image file.",
        ),
        'description?': type('string').describe('A description of the model.'),
        'github_url?': type('string').describe("A URL for the model's source code on GitHub."),
        hardware: type('string').describe(
          'The SKU for the hardware used to run the model. Possible values can be retrieved from the `hardware.list` endpoint.',
        ),
        'license_url?': type('string').describe("A URL for the model's license."),
        name: type('string').describe(
          'The name of the model. This must be unique among all models owned by the user or organization.',
        ),
        owner: type('string').describe(
          'The name of the user or organization that will own the model. This must be the same as the user or organization that is making the API request. In other words, the API token used in the request must belong to this user or organization.',
        ),
        'paper_url?': type('string').describe("A URL for the model's paper."),
        visibility: type("'public' | 'private'").describe(
          'Whether the model should be public or private. A public model can be viewed and run by anyone, whereas a private model can be viewed and run only by the user or organization members that own the model.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name',
    sValidator('param', type({ model_owner: 'string', model_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name',
    sValidator('param', type({ model_owner: 'string', model_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:model_owner/:model_name',
    sValidator('param', type({ model_owner: 'string', model_name: 'string' })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('A description of the model.'),
        'github_url?': type('string').describe("A URL for the model's source code on GitHub."),
        'license_url?': type('string').describe("A URL for the model's license."),
        'paper_url?': type('string').describe("A URL for the model's paper."),
        'readme?': type('string').describe('The README content of the model.'),
        'weights_url?': type('string').describe("A URL for the model's weights."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/examples',
    sValidator('param', type({ model_owner: 'string', model_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/predictions',
    sValidator('param', type({ model_owner: 'string', model_name: 'string' })),
    sValidator(
      'header',
      type({
        'prefer?': type('string').and(/^wait(=([1-9]|[1-9][0-9]|60))?$/),
        'cancel-after?': 'string',
      }),
    ),
    sValidator('json', SchemasPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/readme',
    sValidator('param', type({ model_owner: 'string', model_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions',
    sValidator('param', type({ model_owner: 'string', model_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model_owner/:model_name/versions/:version_id',
    sValidator(
      'param',
      type({ model_owner: 'string', model_name: 'string', version_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model_owner/:model_name/versions/:version_id',
    sValidator(
      'param',
      type({ model_owner: 'string', model_name: 'string', version_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:model_owner/:model_name/versions/:version_id/trainings',
    sValidator(
      'param',
      type({ model_owner: 'string', model_name: 'string', version_id: 'string' }),
    ),
    sValidator('json', SchemasTrainingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
