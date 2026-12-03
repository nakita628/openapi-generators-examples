import { t, type UnwrapSchema } from 'elysia'
import { StateNameSchema, StatesSchema } from '../../components/schemas'

export const AnalysisModel = {
  DescribeDetectorModelAnalysisParams: t.Object({ analysisId: t.String() }),
  DescribeDetectorModelAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDetectorModelAnalysisResultsParams: t.Object({ analysisId: t.String() }),
  GetDetectorModelAnalysisResultsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetDetectorModelAnalysisResultsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartDetectorModelAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartDetectorModelAnalysisBody: t.Object({
    detectorModelDefinition: t.Object(
      {
        states: t.Optional(t.Intersect([StatesSchema, t.Unknown()])),
        initialStateName: t.Optional(t.Intersect([StateNameSchema, t.Unknown()])),
      },
      { description: 'Information that defines how a detector operates.' },
    ),
  }),
} as const

export type AnalysisModel = {
  [k in keyof typeof AnalysisModel]: UnwrapSchema<(typeof AnalysisModel)[k]>
}
