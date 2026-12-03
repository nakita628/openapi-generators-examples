import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeleteObjectResponseSchema,
  DescribeObjectResponseSchema,
  GetObjectResponseSchema,
  ListItemsResponseSchema,
  PutObjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getPath: t.procedure
    .input(
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
      }),
    )
    .output(GetObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPath: t.procedure
    .input(
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
        Body: type('string').describe('The bytes to be stored. '),
      }),
    )
    .output(PutObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePath: t.procedure
    .input(
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
      }),
    )
    .output(DeleteObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headPath: t.procedure
    .input(
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
      }),
    )
    .output(DescribeObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure
    .input(
      type({
        'Path?': type('string')
          .and(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'NextToken?': 'string',
      }),
    )
    .output(ListItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
