import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContentSnippetCreateRequestSchema,
  ContentSnippetListSchema,
  ContentSnippetSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const contentSnippetsRouter = t.router({
  getContentSnippets: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(ContentSnippetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContentSnippets: t.procedure
    .input(ContentSnippetCreateRequestSchema)
    .output(ContentSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSnippetsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ContentSnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContentSnippetsId: t.procedure
    .input(
      type({
        id: 'string',
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The title of the content snippet.'),
        'json_blocks?': type(type({}))
          .array()
          .describe(
            'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
          ),
        'body_markdown?': type('string').describe(
          'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
        ),
        'locale?': type('string').describe('The locale of the content snippet.'),
        'audience_ids?': type('number.integer[] | null').describe(
          'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
        ),
        'ai_chatbot_availability?': type('boolean').describe(
          'Whether the content snippet should be available for AI Chatbot (Fin).',
        ),
        'ai_copilot_availability?': type('boolean').describe(
          'Whether the content snippet should be available for AI Copilot.',
        ),
        'ai_sales_agent_availability?': type('boolean').describe(
          'Whether the content snippet should be available for AI Sales Agent.',
        ),
      }),
    )
    .output(ContentSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContentSnippetsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postContentSnippetsContentSnippetIdTags: t.procedure
    .input(
      type({
        content_snippet_id: 'string',
        id: type('string').describe(
          'The unique identifier of the tag to apply, as given by Intercom.',
        ),
        'admin_id?': type('string | null').describe(
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContentSnippetsContentSnippetIdTagsId: t.procedure
    .input(type({ content_snippet_id: 'string', id: 'string', 'admin_id?': 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
