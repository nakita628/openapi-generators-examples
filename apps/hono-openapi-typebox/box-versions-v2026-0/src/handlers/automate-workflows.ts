import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AutomateWorkflowsSchema,
  AutomateWorkflowStartRequestSchema,
  ClientErrorSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const automateWorkflowsHandler = new Hono()
  .get(
    '/automate_workflows',
    describeRoute({
      operationId: 'get_automate_workflows_v2026.0',
      summary: 'List Automate workflows defined as callable actions',
      description:
        'Returns workflow actions from Automate for a folder, using the\n`WORKFLOW` action category.',
      responses: {
        '200': {
          description: 'Returns workflow actions that can be manually started.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutomateWorkflowsSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Automate Workflows'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folder_id: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automate_workflows/:workflow_id/start',
    describeRoute({
      operationId: 'post_automate_workflows_id_start_v2026.0',
      summary: 'Start Automate workflow',
      description:
        'Starts an Automate workflow manually by using a workflow action ID and file IDs.',
      responses: {
        '204': { description: 'Starts the workflow.' },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Automate Workflows'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workflow_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
    validator('json', toStandardSchemaV1(AutomateWorkflowStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
