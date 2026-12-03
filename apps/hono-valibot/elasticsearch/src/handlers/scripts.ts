import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        context: v.optional(TypesNameSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        script: v.pipe(
          TypesStoredScriptSchema,
          v.description('The script or search template, its parameters, and its language.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        context: v.optional(TypesNameSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        script: v.pipe(
          TypesStoredScriptSchema,
          v.description('The script or search template, its parameters, and its language.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_scripts/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id/:context',
    sValidator('param', v.object({ id: TypesIdSchema, context: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        context: v.optional(TypesNameSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        script: v.pipe(
          TypesStoredScriptSchema,
          v.description('The script or search template, its parameters, and its language.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id/:context',
    sValidator('param', v.object({ id: TypesIdSchema, context: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        context: v.optional(TypesNameSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        script: v.pipe(
          TypesStoredScriptSchema,
          v.description('The script or search template, its parameters, and its language.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_scripts/painless/_execute',
    sValidator(
      'json',
      v.object({
        context: v.pipe(
          v.optional(GlobalScriptsPainlessExecutePainlessContextSchema, 'painless_test'),
          v.description(
            'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          ),
        ),
        context_setup: v.optional(
          v.pipe(
            GlobalScriptsPainlessExecutePainlessContextSetupSchema,
            v.description(
              'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
            ),
          ),
        ),
        script: v.optional(v.pipe(TypesScriptSchema, v.description('The Painless script to run.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/painless/_execute',
    sValidator(
      'json',
      v.object({
        context: v.pipe(
          v.optional(GlobalScriptsPainlessExecutePainlessContextSchema, 'painless_test'),
          v.description(
            'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          ),
        ),
        context_setup: v.optional(
          v.pipe(
            GlobalScriptsPainlessExecutePainlessContextSetupSchema,
            v.description(
              'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
            ),
          ),
        ),
        script: v.optional(v.pipe(TypesScriptSchema, v.description('The Painless script to run.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
