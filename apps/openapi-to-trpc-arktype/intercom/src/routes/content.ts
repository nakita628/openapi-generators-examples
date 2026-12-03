import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContentBulkActionRequestSchema,
  ContentBulkActionResponseSchema,
  ContentSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contentRouter = t.router({
  postContentBulkActions: t.procedure
    .input(ContentBulkActionRequestSchema)
    .output(ContentBulkActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearch: t.procedure
    .input(
      type({
        'query?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'states?': type("'published' | 'draft'").array(),
        'locales?': 'string[]',
        'tag_ids?': 'number.integer[]',
        'tag_operator?': "'IN' | 'NIN'",
        'any_tag_ids?': 'number.integer[]',
        'folder_ids?': 'number.integer[]',
        'folder_entity_type?': "'folder'",
        'content_types?': type(
          "'snippet' | 'external_content' | 'file_source_content' | 'internal_article' | 'article'",
        ).array(),
        'copilot_state?': "'on' | 'off'",
        'fin_service_state?': "'on' | 'off'",
        'fin_sales_state?': "'on' | 'off'",
        'created_by_ids?': 'number.integer[]',
        'last_updated_by_ids?': 'number.integer[]',
        'created_at_after?': 'number.integer',
        'created_at_before?': 'number.integer',
        'updated_at_after?': 'number.integer',
        'updated_at_before?': 'number.integer',
      }),
    )
    .output(ContentSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
