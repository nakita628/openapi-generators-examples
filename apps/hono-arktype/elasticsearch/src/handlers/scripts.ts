import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesScriptSchema,
  TypesNameSchema,
  TypesStoredScriptSchema,
  GlobalScriptsPainlessExecutePainlessContextSchema,
  GlobalScriptsPainlessExecutePainlessContextSetupSchema,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/_scripts/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'context?': TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        script: TypesStoredScriptSchema.describe(
          'The script or search template, its parameters, and its language.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'context?': TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        script: TypesStoredScriptSchema.describe(
          'The script or search template, its parameters, and its language.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_scripts/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id/:context',
    sValidator('param', type({ id: TypesIdSchema, context: TypesNameSchema })),
    sValidator(
      'query',
      type({
        'context?': TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        script: TypesStoredScriptSchema.describe(
          'The script or search template, its parameters, and its language.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id/:context',
    sValidator('param', type({ id: TypesIdSchema, context: TypesNameSchema })),
    sValidator(
      'query',
      type({
        'context?': TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        script: TypesStoredScriptSchema.describe(
          'The script or search template, its parameters, and its language.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_scripts/painless/_execute',
    sValidator(
      'json',
      type({
        'context?': GlobalScriptsPainlessExecutePainlessContextSchema.describe(
          'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
        ),
        'context_setup?': GlobalScriptsPainlessExecutePainlessContextSetupSchema.describe(
          'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
        ),
        'script?': TypesScriptSchema.describe('The Painless script to run.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/painless/_execute',
    sValidator(
      'json',
      type({
        'context?': GlobalScriptsPainlessExecutePainlessContextSchema.describe(
          'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
        ),
        'context_setup?': GlobalScriptsPainlessExecutePainlessContextSetupSchema.describe(
          'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
        ),
        'script?': TypesScriptSchema.describe('The Painless script to run.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
