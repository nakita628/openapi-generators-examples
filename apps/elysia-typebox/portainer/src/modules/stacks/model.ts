import { t, type UnwrapSchema } from 'elysia'

export const StacksModel = {
  StackListQuery: t.Object({ filters: t.Optional(t.String()) }),
  StackInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackUpdateQuery: t.Object({ endpointId: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  StackDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackDeleteQuery: t.Object({
    external: t.Optional(t.Boolean()),
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  StackAssociateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackAssociateQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
    swarmId: t.Integer({ maximum: 9007199254740991 }),
    orphanedRunning: t.Boolean(),
  }),
  StackFileInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackUpdateGitParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackUpdateGitQuery: t.Object({
    endpointId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  StackGitRedeployParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackGitRedeployQuery: t.Object({
    endpointId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  StackMigrateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackStartParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackStartQuery: t.Object({ endpointId: t.Integer({ maximum: 9007199254740991 }) }),
  StackStopParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  StackStopQuery: t.Object({ endpointId: t.Integer({ maximum: 9007199254740991 }) }),
  StackCreateKubernetesGitQuery: t.Object({ endpointId: t.Integer({ maximum: 9007199254740991 }) }),
  StackCreateKubernetesFileQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  StackCreateKubernetesUrlQuery: t.Object({ endpointId: t.Integer({ maximum: 9007199254740991 }) }),
  StackCreateDockerStandaloneFileQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  StackCreateDockerStandaloneFileBody: t.Form({
    Name: t.String({ description: 'Name of the stack' }),
    Env: t.Optional(
      t.String({
        description:
          "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}].",
      }),
    ),
    file: t.Optional(t.File({ description: 'Stack file' })),
  }),
  StackCreateDockerStandaloneRepositoryQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  StackCreateDockerStandaloneStringQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  StackCreateDockerSwarmFileQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  StackCreateDockerSwarmFileBody: t.Form({
    Name: t.Optional(t.String({ description: 'Name of the stack' })),
    SwarmID: t.Optional(t.String({ description: 'Swarm cluster identifier.' })),
    Env: t.Optional(
      t.String({
        description:
          "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}]. Optional",
      }),
    ),
    file: t.Optional(t.File({ description: 'Stack file' })),
  }),
  StackCreateDockerSwarmRepositoryQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  StackCreateDockerSwarmStringQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  StackDeleteKubernetesByNameParams: t.Object({ name: t.String() }),
  StackDeleteKubernetesByNameQuery: t.Object({
    external: t.Optional(t.Boolean()),
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  WebhookInvokeParams: t.Object({ webhookID: t.String() }),
} as const

export type StacksModel = { [k in keyof typeof StacksModel]: UnwrapSchema<(typeof StacksModel)[k]> }
