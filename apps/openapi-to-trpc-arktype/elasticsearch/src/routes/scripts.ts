import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalScriptsPainlessExecutePainlessContextSchema,
  GlobalScriptsPainlessExecutePainlessContextSetupSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesNameSchema,
  TypesScriptSchema,
  TypesStoredScriptSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsId: t.procedure
    .input(type({ id: TypesIdSchema, 'master_timeout?': TypesDurationSchema }))
    .output(type({ _id: TypesIdSchema, found: 'boolean', 'script?': TypesStoredScriptSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'context?': TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        script: TypesStoredScriptSchema.describe(
          'The script or search template, its parameters, and its language.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'context?': TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        script: TypesStoredScriptSchema.describe(
          'The script or search template, its parameters, and its language.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsIdContext: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        context: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        script: TypesStoredScriptSchema.describe(
          'The script or search template, its parameters, and its language.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsIdContext: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        context: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        script: TypesStoredScriptSchema.describe(
          'The script or search template, its parameters, and its language.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsPainlessExecute: t.procedure
    .input(
      type({
        'context?': GlobalScriptsPainlessExecutePainlessContextSchema.describe(
          'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
        ),
        'context_setup?': GlobalScriptsPainlessExecutePainlessContextSetupSchema.describe(
          'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
        ),
        'script?': TypesScriptSchema.describe('The Painless script to run.'),
      }),
    )
    .output(type({ result: type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsPainlessExecute: t.procedure
    .input(
      type({
        'context?': GlobalScriptsPainlessExecutePainlessContextSchema.describe(
          'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
        ),
        'context_setup?': GlobalScriptsPainlessExecutePainlessContextSetupSchema.describe(
          'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
        ),
        'script?': TypesScriptSchema.describe('The Painless script to run.'),
      }),
    )
    .output(type({ result: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
