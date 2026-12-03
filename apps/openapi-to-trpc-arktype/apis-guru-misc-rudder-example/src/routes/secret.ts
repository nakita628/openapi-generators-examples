import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SecretsSchema } from '../components'

const t = initTRPC.create()

export const secretRouter = t.router({
  getSecret: t.procedure
    .output(
      type({
        action: type("'getAllSecrets'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecret: t.procedure
    .input(SecretsSchema)
    .output(
      type({
        action: type("'addSecret'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecret: t.procedure
    .input(SecretsSchema)
    .output(
      type({
        action: type("'updateSecret'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretName: t.procedure
    .input(type({ name: 'string' }))
    .output(
      type({
        action: type("'getSecret'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretName: t.procedure
    .input(type({ name: 'string' }))
    .output(
      type({
        action: type("'deleteSecret'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
