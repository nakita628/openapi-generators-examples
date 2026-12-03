import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchUpdatePresentationResponseSchema,
  PageSchema,
  PresentationSchema,
  RequestSchema,
  SizeSchema,
  ThumbnailSchema,
  WriteControlSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Presentations: t.procedure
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
        'layouts?': type(PageSchema)
          .array()
          .describe(
            'The layouts in the presentation. A layout is a template that determines how content is arranged and styled on the slides that inherit from that layout.',
          ),
        'locale?': type('string').describe(
          'The locale of the presentation, as an IETF BCP 47 language tag.',
        ),
        'masters?': type(PageSchema)
          .array()
          .describe(
            'The slide masters in the presentation. A slide master contains all common page elements and the common properties for a set of layouts. They serve three purposes: - Placeholder shapes on a master contain the default text styles and shape properties of all placeholder shapes on pages that use that master. - The master page properties define the common page properties inherited by its layouts. - Any other shapes on the master slide appear on all slides using that master, regardless of their layout.',
          ),
        'notesMaster?': PageSchema.describe(
          'The notes master in the presentation. It serves three purposes: - Placeholder shapes on a notes master contain the default text styles and shape properties of all placeholder shapes on notes pages. Specifically, a `SLIDE_IMAGE` placeholder shape contains the slide thumbnail, and a `BODY` placeholder shape contains the speaker notes. - The notes master page properties define the common page properties inherited by all notes pages. - Any other shapes on the notes master appear on all notes pages. The notes master is read-only.',
        ),
        'pageSize?': SizeSchema.describe('The size of pages in the presentation.'),
        'presentationId?': type('string').describe('The ID of the presentation.'),
        'revisionId?': type('string').describe(
          "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but a nebulous string. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
        ),
        'slides?': type(PageSchema)
          .array()
          .describe(
            'The slides in the presentation. A slide inherits properties from a slide layout.',
          ),
        'title?': type('string').describe('The title of the presentation.'),
      }),
    )
    .output(PresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PresentationsPresentationId: t.procedure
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
        presentationId: 'string',
      }),
    )
    .output(PresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PresentationsPresentationIdPagesPageObjectId: t.procedure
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
        presentationId: 'string',
        pageObjectId: 'string',
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PresentationsPresentationIdPagesPageObjectIdThumbnail: t.procedure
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
        presentationId: 'string',
        pageObjectId: 'string',
        'thumbnailProperties.mimeType?': "'PNG'",
        'thumbnailProperties.thumbnailSize?':
          "'THUMBNAIL_SIZE_UNSPECIFIED' | 'LARGE' | 'MEDIUM' | 'SMALL'",
      }),
    )
    .output(ThumbnailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PresentationsPresentationIdBatchUpdate: t.procedure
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
        presentationId: 'string',
        'requests?': type(RequestSchema)
          .array()
          .describe('A list of updates to apply to the presentation.'),
        'writeControl?': WriteControlSchema.describe(
          'Provides control over how write requests are executed.',
        ),
      }),
    )
    .output(BatchUpdatePresentationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
