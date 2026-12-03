import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataSchemaSchema,
  PartialQuerySchemaSchema,
  PatchesSchemaSchema,
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
  _200SingleResultSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Compile: t.procedure
    .input(
      type({
        'pretty?': 'boolean',
        'explain?': 'string',
        'metrics?': 'boolean',
        'instrument?': 'boolean',
        body: PartialQuerySchemaSchema,
      }),
    )
    .output(type(type(_200ResultSchema).and(_200MetricsSchema)).and(_200ExplanationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Config: t.procedure
    .input(type({ 'pretty?': 'boolean' }))
    .output(_200SingleResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataPath: t.procedure
    .input(
      type({
        path: 'string',
        'input?': type({ '[string]': 'unknown' }),
        'pretty?': 'boolean',
        'provenance?': 'boolean',
        'explain?': 'string',
        'metrics?': 'boolean',
        'instrument?': 'boolean',
      }),
    )
    .output(
      type(type(type(_200ResultSchema).and(_200ProvenanceSchema)).and(_200MetricsSchema)).and(
        _200ExplanationsSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DataPath: t.procedure
    .input(type({ path: 'string', body: DataSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataPath: t.procedure
    .input(
      type({
        path: 'string',
        'pretty?': 'boolean',
        'provenance?': 'boolean',
        'explain?': 'string',
        'metrics?': 'boolean',
        'instrument?': 'boolean',
      }),
    )
    .output(
      type(type(type(_200ResultSchema).and(_200ProvenanceSchema)).and(_200MetricsSchema)).and(
        _200ExplanationsSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DataPath: t.procedure.input(type({ path: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1DataPath: t.procedure
    .input(type({ path: 'string', body: PatchesSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Policies: t.procedure
    .input(type({ 'pretty?': 'boolean' }))
    .output(_200ResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PoliciesId: t.procedure
    .input(type({ id: 'string', 'pretty?': 'boolean' }))
    .output(_200ResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PoliciesId: t.procedure
    .input(type({ id: 'string', 'pretty?': 'boolean', 'metrics?': 'boolean' }))
    .output(_200ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PoliciesId: t.procedure
    .input(type({ id: 'string', 'pretty?': 'boolean' }))
    .output(
      type(type(type(_200ResultSchema).and(_200ProvenanceSchema)).and(_200MetricsSchema)).and(
        _200ExplanationsSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Query: t.procedure
    .input(type({ q: 'string', 'pretty?': 'boolean', 'explain?': 'string', 'metrics?': 'boolean' }))
    .output(type(type(_200ResultSchema).and(_200MetricsSchema)).and(_200ExplanationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Query: t.procedure
    .input(type({ 'pretty?': 'boolean', 'explain?': 'string', 'metrics?': 'boolean' }))
    .output(type(type(_200ResultSchema).and(_200MetricsSchema)).and(_200ExplanationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
