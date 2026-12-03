import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  GetExclusionsPreviewResponseSchema,
  LocaleSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceGetExclusionsPreviewRouter = t.router({
  postXAmzTargetInspectorServiceGetExclusionsPreview: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        assessmentTemplateArn: type(ArnSchema).and(
          type('unknown').describe(
            'The ARN that specifies the assessment template for which the exclusions preview was requested.',
          ),
        ),
        previewToken: type(UUIDSchema).and(
          type('unknown').describe('The unique identifier associated of the exclusions preview.'),
        ),
        'locale?': type(LocaleSchema).and(
          type('unknown').describe(
            "The locale into which you want to translate the exclusion's title, description, and recommendation.",
          ),
        ),
      }),
    )
    .output(GetExclusionsPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
