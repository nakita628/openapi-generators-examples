import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSchema,
  TemplateSummarySchema,
  ErrorSchema,
} from '../components'

export const templatesHandler = new Hono()
  .post(
    '/templates/apply',
    describeRoute({
      operationId: 'ApplyTemplate',
      tags: ['Templates'],
      summary: 'Apply or dry-run a template',
      description:
        "Applies a template to\ncreate or update a [stack](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/) of InfluxDB\n[resources](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/export/all/#resources).\nThe response contains the diff of changes and the stack ID.\n\nUse this endpoint to install an InfluxDB template to an organization.\nProvide template URLs or template objects in your request.\nTo customize which template resources are installed, use the `actions`\nparameter.\n\nBy default, when you apply a template, InfluxDB installs the template to\ncreate and update stack resources and then generates a diff of the changes.\nIf you pass `dryRun: true` in the request body, InfluxDB validates the\ntemplate and generates the resource diff, but doesn’t make any\nchanges to your instance.\n\n#### Custom values for templates\n\n- Some templates may contain [environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/create/#include-user-definable-resource-names) for custom metadata.\n  To provide custom values for environment references, pass the _`envRefs`_\n  property in the request body.\n  For more information and examples, see how to\n  [define environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#define-environment-references).\n\n- Some templates may contain queries that use\n  [secrets](https://docs.influxdata.com/influxdb/latest/security/secrets/).\n  To provide custom secret values, pass the _`secrets`_ property\n  in the request body.\n  Don't expose secret values in templates.\n  For more information, see [how to pass secrets when installing a template](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#pass-secrets-when-installing-a-template).\n\n#### Required permissions\n\n- `write` permissions for resource types in the template.\n\n#### Rate limits (with InfluxDB Cloud)\n\n- Adjustable service quotas apply.\n  For more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Use templates](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/)\n- [Stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/)\n",
      responses: {
        '200': {
          description:
            "Success.\nThe template dry run succeeded.\nThe response body contains a resource diff of changes that the\ntemplate would have made if installed.\nNo resources were created or updated.\nThe diff and summary won't contain IDs for resources\nthat didn't exist at the time of the dry run.\n",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateSummarySchema)),
            },
          },
        },
        '201': {
          description:
            'Success.\nThe template applied successfully.\nThe response body contains the stack ID, a diff, and a summary.\nThe diff compares the initial state to the state after the template installation.\nThe summary contains newly created resources.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateSummarySchema)),
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity.\n\n\nThe error may indicate one of the following problems:\n\n- The template failed validation.\n- You passed a parameter combination that InfluxDB doesn't support.\n",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = TemplateSummarySchema
                    const M1 = Schema.Struct({ message: Schema.String, code: Schema.String })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '500': {
          description:
            'Internal server error.\n\n#### InfluxDB Cloud\n\n- Returns this error if creating one of the template\n  resources (bucket, dashboard, task, user) exceeds your plan’s\n  adjustable service quotas.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                createExceedsQuota: {
                  summary: 'InfluxDB Cloud: Creating resource would exceed quota.',
                  value: {
                    code: 'internal error',
                    message:
                      'resource_type="tasks" err="failed to apply resource"\n\tmetadata_name="alerting-gates-b84003" err_msg="failed to create tasks[\\"alerting-gates-b84003\\"]: creating task would exceed quota"',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplateApplySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/export',
    describeRoute({
      operationId: 'ExportTemplate',
      tags: ['Templates'],
      summary: 'Export a new template',
      responses: {
        '200': {
          description: 'The template was created successfully. Returns the newly created template.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TemplateSchema)) },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TemplateSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([TemplateExportByIDSchema, TemplateExportByNameSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
