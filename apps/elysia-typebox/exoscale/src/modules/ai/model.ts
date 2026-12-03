import { t, type UnwrapSchema } from 'elysia'

export const AiModel = {
  getInferenceEngineHelpQuery: t.Object({ version: t.Optional(t.String()) }),
  scaleDeploymentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listDeploymentsQuery: t.Object({ visibility: t.Optional(t.String()) }),
  getAiApiKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteAiApiKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateAiApiKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  rotateAiApiKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getDeploymentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteDeploymentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateDeploymentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getModelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteModelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  revealAiApiKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  revealDeploymentApiKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getDeploymentLogsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getDeploymentLogsQuery: t.Object({
    stream: t.Optional(t.Boolean()),
    tail: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type AiModel = { [k in keyof typeof AiModel]: UnwrapSchema<(typeof AiModel)[k]> }
