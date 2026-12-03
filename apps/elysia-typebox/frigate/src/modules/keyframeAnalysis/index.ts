import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { KeyframeAnalysisModel } from './model'

export const keyframeAnalysis = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/keyframe_analysis', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeyframeAnalysisModel.keyframe_analysis_keyframe_analysis_getQuery,
    response: {
      200: KeyframeAnalysisModel.keyframe_analysis_keyframe_analysis_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Keyframe Analysis',
      description:
        "**Access:** Admin role required.\n\nProbe a camera's record stream and classify its keyframe spacing.\n\nDetects smart/+ codecs and long/variable GOPs that degrade recording.",
      operationId: 'keyframe_analysis_keyframe_analysis_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
