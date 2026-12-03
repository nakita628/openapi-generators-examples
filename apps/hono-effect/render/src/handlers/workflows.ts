import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ownerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          workflowID: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          environmentId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          ownerId: Schema.String,
          buildConfig: Schema.Struct({
            branch: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The branch to use for the build, if applicable.',
              }),
            ),
            buildCommand: Schema.String.annotate({
              description:
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            }),
            repo: Schema.String.check(Schema.isPattern(/\S/)).annotate({
              description: 'The repository URL to use for the build. Cannot be blank.',
            }),
            rootDir: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The root directory of the repository to use for the build, if applicable.',
              }),
            ),
            runtime: Schema.suspend(
              () =>
                Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
            ),
          }),
          runCommand: Schema.String.check(Schema.isPattern(/\S/)).annotate({
            description: 'The command to run the workflow. Cannot be blank.',
          }),
          region: Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('oregon')))
            .annotate({ description: 'Defaults to "oregon"' }),
          autoDeployTrigger: Schema.Literals(['commit', 'off', 'checksPass'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('commit')))
            .annotate({
              description:
                'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
            }),
          envVars: Schema.optionalKey(
            Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflowId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflowId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflowId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          buildConfig: Schema.optionalKey(
            Schema.Struct({
              branch: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The branch to use for the build, if applicable.',
                }),
              ),
              buildCommand: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
                }),
              ),
              repo: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/\S/)).annotate({
                  description: 'The repository URL to use for the build. Cannot be blank.',
                }),
              ),
              rootDir: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The root directory of the repository to use for the build, if applicable.',
                }),
              ),
              runtime: Schema.optionalKey(
                Schema.Literals(['elixir', 'go', 'node', 'python', 'ruby']).annotate({
                  description:
                    'The runtime environment for the workflow (e.g., node, python, etc.).',
                }),
              ),
            }).annotate({
              description:
                "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
            }),
          ),
          runCommand: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/\S/)).annotate({
              description: 'The command to run the workflow. Cannot be blank.',
            }),
          ),
          autoDeployTrigger: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
