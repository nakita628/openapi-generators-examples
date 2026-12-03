import { t, type UnwrapSchema } from 'elysia'
import { BuildStatusSchema } from '../../components/schemas'

export const BuildsModel = {
  getSiteBuildParams: t.Object({ build_id: t.String() }),
  updateSiteBuildLogParams: t.Object({ build_id: t.String() }),
  notifyBuildStartParams: t.Object({ build_id: t.String() }),
  notifyBuildStartQuery: t.Object({
    buildbot_version: t.Optional(t.String()),
    build_version: t.Optional(t.String()),
    task_id: t.Optional(t.String()),
  }),
  getAccountBuildStatusParams: t.Object({ account_slug: t.String() }),
  getAccountBuildStatusResponse200: t.Array(BuildStatusSchema),
} as const

export type BuildsModel = { [k in keyof typeof BuildsModel]: UnwrapSchema<(typeof BuildsModel)[k]> }
