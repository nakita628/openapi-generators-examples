import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalyzeEntitiesResponseSchema,
  AnalyzeSentimentResponseSchema,
  AnalyzeSyntaxResponseSchema,
  AnnotateTextResponseSchema,
  DocumentSchema,
  FeaturesSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  postV1beta1DocumentsAnalyzeEntities: t.procedure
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
        'document?': DocumentSchema.describe('Input document.'),
        'encodingType?': type("'NONE' | 'UTF8' | 'UTF16' | 'UTF32'").describe(
          'The encoding type used by the API to calculate offsets.',
        ),
      }),
    )
    .output(AnalyzeEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnalyzeSentiment: t.procedure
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
        'document?': DocumentSchema.describe('Input document.'),
        'encodingType?': type("'NONE' | 'UTF8' | 'UTF16' | 'UTF32'").describe(
          'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
        ),
      }),
    )
    .output(AnalyzeSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnalyzeSyntax: t.procedure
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
        'document?': DocumentSchema.describe('Input document.'),
        'encodingType?': type("'NONE' | 'UTF8' | 'UTF16' | 'UTF32'").describe(
          'The encoding type used by the API to calculate offsets.',
        ),
      }),
    )
    .output(AnalyzeSyntaxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnnotateText: t.procedure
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
        'document?': DocumentSchema.describe('Input document.'),
        'encodingType?': type("'NONE' | 'UTF8' | 'UTF16' | 'UTF32'").describe(
          'The encoding type used by the API to calculate offsets.',
        ),
        'features?': FeaturesSchema.describe('The enabled features.'),
      }),
    )
    .output(AnnotateTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
