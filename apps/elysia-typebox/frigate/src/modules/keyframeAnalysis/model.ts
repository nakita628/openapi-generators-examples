import { t, type UnwrapSchema } from 'elysia'

export const KeyframeAnalysisModel = {
  keyframe_analysis_keyframe_analysis_getQuery: t.Object({
    camera: t.Optional(t.String({ title: 'Camera', default: '' })),
  }),
  keyframe_analysis_keyframe_analysis_getResponse200: t.Unknown(),
} as const

export type KeyframeAnalysisModel = {
  [k in keyof typeof KeyframeAnalysisModel]: UnwrapSchema<(typeof KeyframeAnalysisModel)[k]>
}
