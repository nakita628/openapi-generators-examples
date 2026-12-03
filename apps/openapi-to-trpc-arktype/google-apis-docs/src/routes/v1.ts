import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchUpdateDocumentResponseSchema,
  BodySchema,
  DocumentSchema,
  DocumentStyleSchema,
  FooterSchema,
  FootnoteSchema,
  HeaderSchema,
  InlineObjectSchema,
  ListSchema,
  NamedRangesSchema,
  NamedStylesSchema,
  PositionedObjectSchema,
  RequestSchema,
  SuggestedDocumentStyleSchema,
  SuggestedNamedStylesSchema,
  WriteControlSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Documents: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'body?': BodySchema.describe('Output only. The main body of the document.'),
        'documentId?': type('string').describe('Output only. The ID of the document.'),
        'documentStyle?': DocumentStyleSchema.describe('Output only. The style of the document.'),
        'footers?': type({ '[string]': FooterSchema }).describe(
          'Output only. The footers in the document, keyed by footer ID.',
        ),
        'footnotes?': type({ '[string]': FootnoteSchema }).describe(
          'Output only. The footnotes in the document, keyed by footnote ID.',
        ),
        'headers?': type({ '[string]': HeaderSchema }).describe(
          'Output only. The headers in the document, keyed by header ID.',
        ),
        'inlineObjects?': type({ '[string]': InlineObjectSchema }).describe(
          'Output only. The inline objects in the document, keyed by object ID.',
        ),
        'lists?': type({ '[string]': ListSchema }).describe(
          'Output only. The lists in the document, keyed by list ID.',
        ),
        'namedRanges?': type({ '[string]': NamedRangesSchema }).describe(
          'Output only. The named ranges in the document, keyed by name.',
        ),
        'namedStyles?': NamedStylesSchema.describe(
          'Output only. The named styles of the document.',
        ),
        'positionedObjects?': type({ '[string]': PositionedObjectSchema }).describe(
          'Output only. The positioned objects in the document, keyed by object ID.',
        ),
        'revisionId?': type('string').describe(
          'Output only. The revision ID of the document. Can be used in update requests to specify which revision of a document to apply updates to and how the request should behave if the document has been edited since that revision. Only populated if the user has edit access to the document. The revision ID is not a sequential number but an opaque string. The format of the revision ID might change over time. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the document has not changed. Conversely, a changed ID (for the same document and user) usually means the document has been updated. However, a changed ID can also be due to internal factors such as ID format changes.',
        ),
        'suggestedDocumentStyleChanges?': type({
          '[string]': SuggestedDocumentStyleSchema,
        }).describe(
          'Output only. The suggested changes to the style of the document, keyed by suggestion ID.',
        ),
        'suggestedNamedStylesChanges?': type({ '[string]': SuggestedNamedStylesSchema }).describe(
          'Output only. The suggested changes to the named styles of the document, keyed by suggestion ID.',
        ),
        'suggestionsViewMode?': type(
          "'DEFAULT_FOR_CURRENT_ACCESS' | 'SUGGESTIONS_INLINE' | 'PREVIEW_SUGGESTIONS_ACCEPTED' | 'PREVIEW_WITHOUT_SUGGESTIONS'",
        ).describe(
          'Output only. The suggestions view mode applied to the document. Note: When editing a document, changes must be based on a document with SUGGESTIONS_INLINE.',
        ),
        'title?': type('string').describe('The title of the document.'),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DocumentsDocumentId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        documentId: 'string',
        'suggestionsViewMode?':
          "'DEFAULT_FOR_CURRENT_ACCESS' | 'SUGGESTIONS_INLINE' | 'PREVIEW_SUGGESTIONS_ACCEPTED' | 'PREVIEW_WITHOUT_SUGGESTIONS'",
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DocumentsDocumentIdBatchUpdate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        documentId: 'string',
        'requests?': type(RequestSchema)
          .array()
          .describe('A list of updates to apply to the document.'),
        'writeControl?': WriteControlSchema.describe(
          'Provides control over how write requests are executed.',
        ),
      }),
    )
    .output(BatchUpdateDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
