import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowID: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    sValidator(
      'json',
      z.object({
        name: z.string(),
        ownerId: z.string(),
        buildConfig: z.object({
          branch: z
            .string()
            .meta({ description: 'The branch to use for the build, if applicable.' })
            .exactOptional(),
          buildCommand: z
            .string()
            .meta({
              description:
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            }),
          repo: z
            .string()
            .regex(/\S/)
            .meta({ description: 'The repository URL to use for the build. Cannot be blank.' }),
          rootDir: z
            .string()
            .meta({
              description:
                'The root directory of the repository to use for the build, if applicable.',
            })
            .exactOptional(),
          runtime: z.lazy(
            () =>
              Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
          ),
        }),
        runCommand: z
          .string()
          .regex(/\S/)
          .meta({ description: 'The command to run the workflow. Cannot be blank.' }),
        region: z
          .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
          .default('oregon')
          .meta({ description: 'Defaults to "oregon"' }),
        autoDeployTrigger: z
          .enum(['commit', 'off', 'checksPass'])
          .default('commit')
          .meta({
            description:
              'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
          })
          .exactOptional(),
        envVars:
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId',
    sValidator('param', z.object({ workflowId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId',
    sValidator('param', z.object({ workflowId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    sValidator('param', z.object({ workflowId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        buildConfig: z
          .object({
            branch: z
              .string()
              .meta({ description: 'The branch to use for the build, if applicable.' })
              .exactOptional(),
            buildCommand: z
              .string()
              .meta({
                description:
                  'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
              })
              .exactOptional(),
            repo: z
              .string()
              .regex(/\S/)
              .meta({ description: 'The repository URL to use for the build. Cannot be blank.' })
              .exactOptional(),
            rootDir: z
              .string()
              .meta({
                description:
                  'The root directory of the repository to use for the build, if applicable.',
              })
              .exactOptional(),
            runtime: z
              .enum(['elixir', 'go', 'node', 'python', 'ruby'])
              .meta({
                description: 'The runtime environment for the workflow (e.g., node, python, etc.).',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
          })
          .exactOptional(),
        runCommand: z
          .string()
          .regex(/\S/)
          .meta({ description: 'The command to run the workflow. Cannot be blank.' })
          .exactOptional(),
        autoDeployTrigger: z
          .lazy(
            () =>
              Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
