import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  LabelsSchema,
  VariablePropertiesSchema,
  VariableSchema,
  VariablesSchema,
} from '../components'

const t = initTRPC.create()

export const variablesRouter = t.router({
  getVariables: t.procedure
    .input(type({ 'org?': 'string', 'orgID?': 'string' }))
    .output(VariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariables: t.procedure
    .input(VariableSchema)
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariablesVariableID: t.procedure
    .input(type({ variableID: 'string' }))
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVariablesVariableID: t.procedure
    .input(
      type({
        variableID: 'string',
        arguments: VariablePropertiesSchema,
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': 'string',
        'id?': 'string',
        'labels?': LabelsSchema,
        'links?': type({ 'labels?': 'string.url', 'org?': 'string.url', 'self?': 'string.url' }),
        name: 'string',
        orgID: 'string',
        'selected?': 'string[]',
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariablesVariableID: t.procedure.input(type({ variableID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVariablesVariableID: t.procedure
    .input(
      type({
        variableID: 'string',
        arguments: VariablePropertiesSchema,
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': 'string',
        'id?': 'string',
        'labels?': LabelsSchema,
        'links?': type({ 'labels?': 'string.url', 'org?': 'string.url', 'self?': 'string.url' }),
        name: 'string',
        orgID: 'string',
        'selected?': 'string[]',
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariablesVariableIDLabels: t.procedure
    .input(type({ variableID: 'string' }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariablesVariableIDLabels: t.procedure
    .input(type({ variableID: 'string', 'labelID?': 'string' }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariablesVariableIDLabelsLabelID: t.procedure
    .input(type({ variableID: 'string', labelID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
