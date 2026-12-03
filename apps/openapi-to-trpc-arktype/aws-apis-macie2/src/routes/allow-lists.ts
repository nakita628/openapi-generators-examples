import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAllowListResponseSchema,
  DeleteAllowListResponseSchema,
  GetAllowListResponseSchema,
  ListAllowListsResponseSchema,
  S3WordsListSchema,
  StringMin1Max512PatternSSSchema,
  StringSchema,
  UpdateAllowListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const allowListsRouter = t.router({
  getAllowLists: t.procedure
    .input(
      type({ 'maxResults?': 'number.integer >= 1 & number.integer <= 25', 'nextToken?': 'string' }),
    )
    .output(ListAllowListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowLists: t.procedure
    .input(
      type({
        clientToken: type('string').describe(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
        criteria: type({
          'regex?': type(StringMin1Max512PatternSSSchema).and(
            type('unknown').describe(
              'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
            ),
          ),
          's3WordsList?': type(S3WordsListSchema).and(
            type('unknown').describe(
              'The location and name of the S3 object that lists specific text to ignore.',
            ),
          ),
        }).describe(
          "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
        ),
        'description?': type('string')
          .and(/^[\s\S]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'A custom description of the allow list. The description can contain as many as 512 characters.',
          ),
        name: type('string')
          .and(/^.+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A custom name for the allow list. The name can contain as many as 128 characters.',
          ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
        ),
      }),
    )
    .output(CreateAllowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAllowListsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetAllowListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAllowListsId: t.procedure
    .input(
      type({
        id: 'string',
        criteria: type({
          'regex?': type(StringMin1Max512PatternSSSchema).and(
            type('unknown').describe(
              'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
            ),
          ),
          's3WordsList?': type(S3WordsListSchema).and(
            type('unknown').describe(
              'The location and name of the S3 object that lists specific text to ignore.',
            ),
          ),
        }).describe(
          "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
        ),
        'description?': type('string')
          .and(/^[\s\S]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'A custom description of the allow list. The description can contain as many as 512 characters.',
          ),
        name: type('string')
          .and(/^.+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A custom name for the allow list. The name can contain as many as 128 characters.',
          ),
      }),
    )
    .output(UpdateAllowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllowListsId: t.procedure
    .input(type({ id: 'string', 'ignoreJobChecks?': 'string' }))
    .output(DeleteAllowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
