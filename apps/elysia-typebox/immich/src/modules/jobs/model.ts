import { t, type UnwrapSchema } from 'elysia'

export const JobsModel = {
  runQueueCommandLegacyParams: t.Object({
    name: t.UnionEnum(
      [
        'thumbnailGeneration',
        'metadataExtraction',
        'videoConversion',
        'faceDetection',
        'facialRecognition',
        'smartSearch',
        'duplicateDetection',
        'backgroundTask',
        'storageTemplateMigration',
        'migration',
        'search',
        'sidecar',
        'library',
        'notifications',
        'backupDatabase',
        'ocr',
        'workflow',
        'integrityCheck',
        'editor',
      ],
      { description: 'Queue name', default: undefined },
    ),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
