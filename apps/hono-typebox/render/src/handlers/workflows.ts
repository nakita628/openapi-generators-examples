import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Array(Type.String())),
        ownerId: Type.Optional(Type.Array(Type.String())),
        workflowID: Type.Optional(Type.Array(Type.String())),
        environmentId: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        ownerId: Type.String(),
        buildConfig: Type.Object({
          branch: Type.Optional(
            Type.String({ description: 'The branch to use for the build, if applicable.' }),
          ),
          buildCommand: Type.String({
            description:
              'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          }),
          repo: Type.String({
            pattern: '\\S',
            description: 'The repository URL to use for the build. Cannot be blank.',
          }),
          rootDir: Type.Optional(
            Type.String({
              description:
                'The root directory of the repository to use for the build, if applicable.',
            }),
          ),
          runtime:
            Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
        }),
        runCommand: Type.String({
          pattern: '\\S',
          description: 'The command to run the workflow. Cannot be blank.',
        }),
        region: Type.Optional(
          Type.Union(
            [
              Type.Literal('frankfurt'),
              Type.Literal('oregon'),
              Type.Literal('ohio'),
              Type.Literal('singapore'),
              Type.Literal('virginia'),
            ],
            { description: 'Defaults to "oregon"', default: 'oregon' },
          ),
        ),
        autoDeployTrigger: Type.Optional(
          Type.Union([Type.Literal('commit'), Type.Literal('off'), Type.Literal('checksPass')], {
            description:
              'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
            default: 'commit',
          }),
        ),
        envVars: Type.Optional(
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        buildConfig: Type.Optional(
          Type.Object(
            {
              branch: Type.Optional(
                Type.String({ description: 'The branch to use for the build, if applicable.' }),
              ),
              buildCommand: Type.Optional(
                Type.String({
                  description:
                    'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
                }),
              ),
              repo: Type.Optional(
                Type.String({
                  pattern: '\\S',
                  description: 'The repository URL to use for the build. Cannot be blank.',
                }),
              ),
              rootDir: Type.Optional(
                Type.String({
                  description:
                    'The root directory of the repository to use for the build, if applicable.',
                }),
              ),
              runtime: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('elixir'),
                    Type.Literal('go'),
                    Type.Literal('node'),
                    Type.Literal('python'),
                    Type.Literal('ruby'),
                  ],
                  {
                    description:
                      'The runtime environment for the workflow (e.g., node, python, etc.).',
                  },
                ),
              ),
            },
            {
              description:
                "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
            },
          ),
        ),
        runCommand: Type.Optional(
          Type.String({
            pattern: '\\S',
            description: 'The command to run the workflow. Cannot be blank.',
          }),
        ),
        autoDeployTrigger: Type.Optional(
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
