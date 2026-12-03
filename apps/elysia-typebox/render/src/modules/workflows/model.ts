import { t, type UnwrapSchema } from 'elysia'
import { WorkflowWithCursorSchema } from '../../components/schemas'

export const WorkflowsModel = {
  listWorkflowsQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
    ownerId: t.Optional(t.Array(t.String())),
    workflowID: t.Optional(t.Array(t.String())),
    environmentId: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listWorkflowsResponse200: t.Array(WorkflowWithCursorSchema),
  createWorkflowBody: t.Object({
    name: t.String(),
    ownerId: t.String(),
    buildConfig: t.Object({
      branch: t.Optional(
        t.String({ description: 'The branch to use for the build, if applicable.' }),
      ),
      buildCommand: t.String({
        description:
          'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
      }),
      repo: t.String({
        pattern: '\\S',
        description: 'The repository URL to use for the build. Cannot be blank.',
      }),
      rootDir: t.Optional(
        t.String({
          description: 'The root directory of the repository to use for the build, if applicable.',
        }),
      ),
      runtime: t.Unknown(),
    }),
    runCommand: t.String({
      pattern: '\\S',
      description: 'The command to run the workflow. Cannot be blank.',
    }),
    region: t.UnionEnum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'], {
      description: 'Defaults to "oregon"',
      default: 'oregon',
    }),
    autoDeployTrigger: t.Optional(
      t.UnionEnum(['commit', 'off', 'checksPass'], {
        description:
          'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
        default: 'commit',
      }),
    ),
    envVars: t.Optional(t.Unknown()),
  }),
  createWorkflowResponse201: t.Object({
    id: t.String(),
    name: t.String(),
    ownerId: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    buildConfig: t.Unknown(),
    runCommand: t.String({ description: 'Command to run the workflow.' }),
    region: t.Unknown(),
    environmentId: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    autoDeployTrigger: t.Optional(t.Unknown()),
    defaultVersionId: t.Optional(
      t.String({
        description:
          'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
      }),
    ),
  }),
  getWorkflowParams: t.Object({ workflowId: t.String() }),
  getWorkflowResponse200: t.Unknown(),
  deleteWorkflowParams: t.Object({ workflowId: t.String() }),
  updateWorkflowParams: t.Object({ workflowId: t.String() }),
  updateWorkflowBody: t.Object({
    name: t.Optional(t.String()),
    buildConfig: t.Optional(
      t.Object(
        {
          branch: t.Optional(
            t.String({ description: 'The branch to use for the build, if applicable.' }),
          ),
          buildCommand: t.Optional(
            t.String({
              description:
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            }),
          ),
          repo: t.Optional(
            t.String({
              pattern: '\\S',
              description: 'The repository URL to use for the build. Cannot be blank.',
            }),
          ),
          rootDir: t.Optional(
            t.String({
              description:
                'The root directory of the repository to use for the build, if applicable.',
            }),
          ),
          runtime: t.Optional(
            t.UnionEnum(['elixir', 'go', 'node', 'python', 'ruby'], {
              description: 'The runtime environment for the workflow (e.g., node, python, etc.).',
              default: undefined,
            }),
          ),
        },
        {
          description:
            "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
        },
      ),
    ),
    runCommand: t.Optional(
      t.String({
        pattern: '\\S',
        description: 'The command to run the workflow. Cannot be blank.',
      }),
    ),
    autoDeployTrigger: t.Optional(t.Unknown()),
  }),
  updateWorkflowResponse200: t.Unknown(),
} as const

export type WorkflowsModel = {
  [k in keyof typeof WorkflowsModel]: UnwrapSchema<(typeof WorkflowsModel)[k]>
}
