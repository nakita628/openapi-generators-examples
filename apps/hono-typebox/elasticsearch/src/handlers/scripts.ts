import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        context: Type.Optional(TypesNameSchema),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', Type.Object({ script: TypesStoredScriptSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        context: Type.Optional(TypesNameSchema),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', Type.Object({ script: TypesStoredScriptSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_scripts/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id/:context',
    tbValidator('param', Type.Object({ id: TypesIdSchema, context: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        context: Type.Optional(TypesNameSchema),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', Type.Object({ script: TypesStoredScriptSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id/:context',
    tbValidator('param', Type.Object({ id: TypesIdSchema, context: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        context: Type.Optional(TypesNameSchema),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', Type.Object({ script: TypesStoredScriptSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_scripts/painless/_execute',
    tbValidator(
      'json',
      Type.Object({
        context: Type.Optional(
          Type.Intersect([GlobalScriptsPainlessExecutePainlessContextSchema], {
            default: 'painless_test',
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          }),
        ),
        context_setup: Type.Optional(GlobalScriptsPainlessExecutePainlessContextSetupSchema),
        script: Type.Optional(TypesScriptSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/painless/_execute',
    tbValidator(
      'json',
      Type.Object({
        context: Type.Optional(
          Type.Intersect([GlobalScriptsPainlessExecutePainlessContextSchema], {
            default: 'painless_test',
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          }),
        ),
        context_setup: Type.Optional(GlobalScriptsPainlessExecutePainlessContextSetupSchema),
        script: Type.Optional(TypesScriptSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
