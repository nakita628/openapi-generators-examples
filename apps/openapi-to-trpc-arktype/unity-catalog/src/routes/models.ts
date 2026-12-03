import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateModelVersionSchema,
  CreateRegisteredModelSchema,
  ListModelVersionsResponseSchema,
  ListRegisteredModelsResponseSchema,
  ModelVersionInfoSchema,
  RegisteredModelInfoSchema,
} from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure
    .input(
      type({
        'catalog_name?': 'string',
        'schema_name?': 'string',
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50',
        'page_token?': 'string',
        'include_browse?': 'boolean',
      }),
    )
    .output(ListRegisteredModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModels: t.procedure
    .input(CreateRegisteredModelSchema)
    .output(RegisteredModelInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullName: t.procedure
    .input(type({ full_name: 'string', 'include_browse?': 'boolean' }))
    .output(RegisteredModelInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsFullName: t.procedure
    .input(type({ full_name: 'string', 'force?': 'boolean' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullName: t.procedure
    .input(
      type({
        full_name: 'string',
        'owner?': type('string').describe(
          'Username of the new owner. Only a metastore admin can transfer a model to another user.',
        ),
        'comment?': type('string').describe('User-provided free-form text description.'),
        'new_name?': type('string').describe('New name for the model.'),
      }),
    )
    .output(RegisteredModelInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsVersions: t.procedure
    .input(CreateModelVersionSchema)
    .output(ModelVersionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullNameVersions: t.procedure
    .input(
      type({
        full_name: 'string',
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50',
        'page_token?': 'string',
      }),
    )
    .output(ListModelVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullNameVersionsVersion: t.procedure
    .input(
      type({
        full_name: 'string',
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ModelVersionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsFullNameVersionsVersion: t.procedure
    .input(
      type({
        full_name: 'string',
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullNameVersionsVersion: t.procedure
    .input(
      type({
        full_name: 'string',
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'comment?': type('string').describe('User-provided free-form text description.'),
      }),
    )
    .output(ModelVersionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullNameVersionsVersionFinalize: t.procedure
    .input(
      type({
        full_name: 'string',
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ModelVersionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
