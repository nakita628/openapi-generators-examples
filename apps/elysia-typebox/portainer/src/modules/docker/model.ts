import { t, type UnwrapSchema } from 'elysia'
import { ImagesImageResponseSchema } from '../../components/schemas'

export const DockerModel = {
  dockerContainerGpusInspectParams: t.Object({
    environmentId: t.Integer({ maximum: 9007199254740991 }),
    containerId: t.Integer({ maximum: 9007199254740991 }),
  }),
  dockerDashboardParams: t.Object({ environmentId: t.Integer({ maximum: 9007199254740991 }) }),
  dockerImagesListParams: t.Object({ environmentId: t.Integer({ maximum: 9007199254740991 }) }),
  dockerImagesListQuery: t.Object({ withUsage: t.Optional(t.Boolean()) }),
  dockerImagesListResponse200: t.Array(ImagesImageResponseSchema),
} as const

export type DockerModel = { [k in keyof typeof DockerModel]: UnwrapSchema<(typeof DockerModel)[k]> }
