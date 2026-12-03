import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContentImportSourceSchema,
  ContentImportSourcesListSchema,
  CreateContentImportSourceRequestSchema,
  CreateExternalPageRequestSchema,
  ExternalPageSchema,
  ExternalPagesListSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const aiRouter = t.router({
  getAiContentImportSources: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
      }),
    )
    .output(ContentImportSourcesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiContentImportSources: t.procedure
    .input(CreateContentImportSourceRequestSchema)
    .output(ContentImportSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiContentImportSourcesSourceId: t.procedure
    .input(type({ source_id: 'string' }))
    .output(ContentImportSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiContentImportSourcesSourceId: t.procedure
    .input(
      type({
        source_id: 'string',
        sync_behavior: type("'api' | 'automatic' | 'manual'").describe(
          'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
        ),
        'status?': type("'active' | 'deactivated'").describe(
          'The status of the content import source.',
        ),
        url: type('string').describe(
          'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
        ),
        'audience_ids?': type('number.integer | number.integer[] | null').describe(
          'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
        ),
        'apply_audience_to_existing_content?': type('boolean').describe(
          'When true, the audience will be applied to all existing external pages belonging to this content import source.',
        ),
      }),
    )
    .output(ContentImportSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiContentImportSourcesSourceId: t.procedure
    .input(type({ source_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiExternalPages: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
      }),
    )
    .output(ExternalPagesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExternalPages: t.procedure
    .input(CreateExternalPageRequestSchema)
    .output(ExternalPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiExternalPagesPageId: t.procedure
    .input(type({ page_id: 'string' }))
    .output(ExternalPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiExternalPagesPageId: t.procedure
    .input(
      type({
        page_id: 'string',
        title: type('string').describe('The title of the external page.'),
        html: type('string').describe('The body of the external page in HTML.'),
        'url?': type('string').describe(
          "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
        ),
        'ai_agent_availability?': type('boolean').describe(
          'Whether the external page should be used to answer questions by AI Agent.',
        ),
        'ai_copilot_availability?': type('boolean').describe(
          'Whether the external page should be used to answer questions by AI Copilot.',
        ),
        'ai_sales_agent_availability?': type('boolean').describe(
          'Whether the external page should be used to answer questions by AI Sales Agent.',
        ),
        locale: type('string').describe(
          'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
        ),
        source_id: type('number.integer').describe(
          'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
        ),
        external_id: type('string').describe(
          'The identifier for the external page which was given by the source. Must be unique for the source.',
        ),
        'audience_ids?': type('number.integer[] | null').describe(
          'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
        ),
      }),
    )
    .output(ExternalPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiExternalPagesPageId: t.procedure
    .input(type({ page_id: 'string' }))
    .output(ExternalPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExternalPagesExternalPageIdTags: t.procedure
    .input(
      type({
        external_page_id: 'string',
        id: type('string').describe(
          'The unique identifier of the tag to apply, as given by Intercom.',
        ),
        'admin_id?': type('string | null').describe(
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiExternalPagesExternalPageIdTagsId: t.procedure
    .input(type({ external_page_id: 'string', id: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
