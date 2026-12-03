import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v8Router = t.router({
  postV8Artifacts: t.procedure
    .input(type({ 'teamId?': 'string', hashes: type('string[]').describe('artifact hashes') }))
    .output(
      type({
        '[string]': type(
          type(type({ size: 'number', 'tag?': 'string', taskDurationMs: 'number' })).or(
            type({ message: 'string', name: 'string', 'stack?': 'string' }),
          ),
        ).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV8ArtifactsEvents: t.procedure
    .input(
      type({
        'teamId?': 'string',
        body: type(
          type({
            'duration?': type('number').describe(
              'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
            ),
            event: type("'HIT' | 'MISS'").describe(
              'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
            ),
            hash: type('string').describe('The artifact hash'),
            sessionId: type('string').describe(
              'A UUID (universally unique identifer) for the session that generated this event.',
            ),
            source: type("'LOCAL' | 'REMOTE'").describe(
              "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
            ),
            '+': 'reject',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV8ArtifactsStatus: t.procedure
    .input(type({ 'teamId?': 'string' }))
    .output(type({ status: "'disabled' | 'enabled' | 'over_limit' | 'paused'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV8ArtifactsHash: t.procedure
    .input(type({ hash: type('string').describe('The artifact hash'), 'teamId?': 'string' }))
    .output(
      type('unknown').describe(
        'An octet stream response that will be piped to the response stream.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV8ArtifactsHash: t.procedure
    .input(type({ hash: type('string').describe('The artifact hash'), 'teamId?': 'string' }))
    .output(
      type({ urls: type('string[]').describe('Array of URLs where the artifact was updated') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV8ArtifactsHash: t.procedure
    .input(type({ hash: type('string').describe('The artifact hash'), 'teamId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
