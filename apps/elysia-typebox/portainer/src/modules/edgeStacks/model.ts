import { t, type UnwrapSchema } from 'elysia'
import { PortainerEdgeStackSchema } from '../../components/schemas'

export const EdgeStacksModel = {
  EdgeStackListQuery: t.Object({ summarizeStatuses: t.Optional(t.Boolean()) }),
  EdgeStackListResponse200: t.Array(PortainerEdgeStackSchema),
  EdgeStackInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeStackUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeStackDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeStackFileParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeStackStatusUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeStackCreateFileQuery: t.Object({ dryrun: t.Optional(t.String()) }),
  EdgeStackCreateFileBody: t.Form({
    Name: t.String({
      description:
        'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
    }),
    file: t.File({ description: 'Content of the Stack file' }),
    EdgeGroups: t.String({ description: 'JSON stringified array of Edge Groups ids' }),
    DeploymentType: t.Integer({
      maximum: 9007199254740991,
      description: "deploy type 0 - 'compose', 1 - 'kubernetes'",
    }),
    Registries: t.Optional(
      t.String({ description: 'JSON stringified array of Registry ids to use for this stack' }),
    ),
    UseManifestNamespaces: t.Optional(
      t.BooleanString({
        description:
          "Uses the manifest's namespaces instead of the default one, relevant only for kube environments",
      }),
    ),
    PrePullImage: t.Optional(t.BooleanString({ description: 'Pre Pull image' })),
    RetryDeploy: t.Optional(t.BooleanString({ description: 'Retry deploy' })),
  }),
  EdgeStackCreateRepositoryQuery: t.Object({ dryrun: t.Optional(t.String()) }),
  EdgeStackCreateStringQuery: t.Object({ dryrun: t.Optional(t.String()) }),
} as const

export type EdgeStacksModel = {
  [k in keyof typeof EdgeStacksModel]: UnwrapSchema<(typeof EdgeStacksModel)[k]>
}
