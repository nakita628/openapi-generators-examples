import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(
            /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
          )
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(
            /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
          )
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        Tags: type({ '[string]': TagValueSchema }).describe('One or more tags.'),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(
            /^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_\/.-]{0,63}:\d+:policy\/[0-9A-Za-z_-]{1,128}$/,
          )
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tagKeys: type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200')),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
