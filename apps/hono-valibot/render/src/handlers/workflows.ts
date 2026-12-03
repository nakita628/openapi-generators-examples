import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      v.object({
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        workflowID: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    sValidator(
      'json',
      v.object({
        name: v.string(),
        ownerId: v.string(),
        buildConfig: v.object({
          branch: v.optional(
            v.pipe(v.string(), v.description('The branch to use for the build, if applicable.')),
          ),
          buildCommand: v.pipe(
            v.string(),
            v.description(
              'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            ),
          ),
          repo: v.pipe(
            v.pipe(v.string(), v.regex(/\S/)),
            v.description('The repository URL to use for the build. Cannot be blank.'),
          ),
          rootDir: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The root directory of the repository to use for the build, if applicable.',
              ),
            ),
          ),
          runtime: v.lazy(
            () =>
              Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
          ),
        }),
        runCommand: v.pipe(
          v.pipe(v.string(), v.regex(/\S/)),
          v.description('The command to run the workflow. Cannot be blank.'),
        ),
        region: v.pipe(
          v.optional(
            v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']),
            'oregon',
          ),
          v.description('Defaults to "oregon"'),
        ),
        autoDeployTrigger: v.pipe(
          v.optional(v.picklist(['commit', 'off', 'checksPass']), 'commit'),
          v.description(
            'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
          ),
        ),
        envVars: v.optional(
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId',
    sValidator('param', v.object({ workflowId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId',
    sValidator('param', v.object({ workflowId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    sValidator('param', v.object({ workflowId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.string(),
          buildConfig: v.pipe(
            v.partial(
              v.object({
                branch: v.pipe(
                  v.string(),
                  v.description('The branch to use for the build, if applicable.'),
                ),
                buildCommand: v.pipe(
                  v.string(),
                  v.description(
                    'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
                  ),
                ),
                repo: v.pipe(
                  v.pipe(v.string(), v.regex(/\S/)),
                  v.description('The repository URL to use for the build. Cannot be blank.'),
                ),
                rootDir: v.pipe(
                  v.string(),
                  v.description(
                    'The root directory of the repository to use for the build, if applicable.',
                  ),
                ),
                runtime: v.pipe(
                  v.picklist(['elixir', 'go', 'node', 'python', 'ruby']),
                  v.description(
                    'The runtime environment for the workflow (e.g., node, python, etc.).',
                  ),
                ),
              }),
            ),
            v.description(
              "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
            ),
          ),
          runCommand: v.pipe(
            v.pipe(v.string(), v.regex(/\S/)),
            v.description('The command to run the workflow. Cannot be blank.'),
          ),
          autoDeployTrigger: v.lazy(
            () =>
              Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
