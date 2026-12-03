import { t, type UnwrapSchema } from 'elysia'

export const DeploysModel = {
  cancelSiteDeployParams: t.Object({ deploy_id: t.String() }),
  getDeployParams: t.Object({ deploy_id: t.String() }),
  deleteDeployParams: t.Object({ deploy_id: t.String() }),
  lockDeployParams: t.Object({ deploy_id: t.String() }),
  unlockDeployParams: t.Object({ deploy_id: t.String() }),
  uploadDeployFileParams: t.Object({ deploy_id: t.String(), path: t.String() }),
  uploadDeployFileQuery: t.Object({ size: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  uploadDeployFileBody: t.Uint8Array(),
  uploadDeployFunctionParams: t.Object({ deploy_id: t.String(), name: t.String() }),
  uploadDeployFunctionQuery: t.Object({
    runtime: t.Optional(t.String()),
    invocation_mode: t.Optional(t.String()),
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  uploadDeployFunctionHeaders: t.Object({
    'x-nf-retry-count': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  uploadDeployFunctionBody: t.Uint8Array(),
  uploadDeployServerParams: t.Object({ deploy_id: t.String(), code_sha: t.String() }),
  uploadDeployServerQuery: t.Object({ size: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  uploadDeployServerHeaders: t.Object({
    'x-nf-retry-count': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  uploadDeployServerBody: t.Uint8Array(),
  uploadDeployEdgeFunctionParams: t.Object({ deploy_id: t.String(), code_sha: t.String() }),
  uploadDeployEdgeFunctionHeaders: t.Object({
    'x-nf-retry-count': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  uploadDeployEdgeFunctionBody: t.Uint8Array(),
} as const

export type DeploysModel = {
  [k in keyof typeof DeploysModel]: UnwrapSchema<(typeof DeploysModel)[k]>
}
