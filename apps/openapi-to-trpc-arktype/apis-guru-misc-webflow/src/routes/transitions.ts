import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  PostHeartbeatsSchema,
  PostTransitionExecutionSchema,
  PostTransitionsSchema,
  TransitionExecutionSchema,
  TransitionExecutionsSchema,
  TransitionSchema,
  TransitionsSchema,
} from '../components'

const t = initTRPC.create()

export const transitionsRouter = t.router({
  getTransitions: t.procedure
    .input(type({ 'transitionType?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' }))
    .output(TransitionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitions: t.procedure
    .input(PostTransitionsSchema)
    .output(TransitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitions: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionId: t.procedure
    .input(type({ transitionId: 'string' }))
    .output(TransitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransitionsTransitionId: t.procedure
    .input(type({ transitionId: 'string' }))
    .output(TransitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionId: t.procedure
    .input(type({ transitionId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransitionsTransitionId: t.procedure
    .input(
      type({
        transitionId: 'string',
        'assets?': type({
          'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/),
        }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['jsRemoteComponent'].includes(key) ||
              type('string')
                .and(/^las:asset:[a-f0-9]{32}$/)
                .allows(value),
          ),
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'environment?': type({ '[string]': 'string' }),
        'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
        'inputJsonSchema?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'outputJsonSchema?': type({}),
        'parameters?': type(
          type({
            'cpu?': '256 | 512 | 1024',
            'environment?': type(type({ '[string]': 'string' })).or('null'),
            'environmentSecrets?': type(
              type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
            ).or('null'),
            'imageUrl?': 'string',
            'memory?': '512 | 1024 | 2048 | 4096 | 8192',
            'secretId?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).or('null'),
            '+': 'reject',
          }),
        ).or(
          type({
            'assets?': type({
              'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/),
            }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) =>
                  ['jsRemoteComponent'].includes(key) ||
                  type('string')
                    .and(/^las:asset:[a-f0-9]{32}$/)
                    .allows(value),
              ),
            ),
            '+': 'reject',
          }),
        ),
      }),
    )
    .output(TransitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionIdExecutions: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'order?': 'string',
        'executionId?': 'string',
        transitionId: 'string',
        'status?': 'string',
        'maxResults?': 'string',
        'sortBy?': 'string',
      }),
    )
    .output(TransitionExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitionsTransitionIdExecutions: t.procedure
    .input(type({ transitionId: 'string', body: PostTransitionExecutionSchema }))
    .output(TransitionExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutions: t.procedure
    .input(type({ transitionId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(type({ transitionId: 'string', executionId: 'string' }))
    .output(TransitionExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(type({ transitionId: 'string', executionId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(
      type({
        transitionId: 'string',
        executionId: 'string',
        'error?': type({
          message: type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
          '+': 'reject',
        }),
        'output?': type({}),
        'startTime?': type(
          type('string').and(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ).or('null'),
        'status?': 'string',
      }),
    )
    .output(TransitionExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitionsTransitionIdExecutionsExecutionIdHeartbeats: t.procedure
    .input(type({ transitionId: 'string', executionId: 'string', body: PostHeartbeatsSchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutionsExecutionIdHeartbeats: t.procedure
    .input(type({ transitionId: 'string', executionId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
