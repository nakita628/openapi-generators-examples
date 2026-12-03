import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientProfileSchema,
  ErrorSchema,
  OperationStatusSchema,
  PamMessageSchema,
  ProjectCompletionReportSchema,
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

export const pamHandler = new Hono()
  .post(
    '/pam/chat',
    describeRoute({
      description: 'Sends a message to the channel.',
      operationId: 'postMessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Missing Parameter',
        },
      },
      summary: 'Sends a message to chat',
      tags: ['Pam'],
    }),
    validator('json', toStandardSchemaV1(PamMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pam/profiles/client/:clientId',
    describeRoute({
      description: 'Get the Pam  profile of a client for this client ID',
      operationId: 'getClientProfileForPam',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientProfileSchema)) },
          },
          description: 'Client profile',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'ClientProfileNotFound',
        },
      },
      summary: 'Get the Pam profile of a client for this client ID',
      tags: ['Pam'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          clientId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pam/projects/:projectId/completion-report',
    describeRoute({
      description: 'Get completion report data of a project',
      operationId: 'getProjectCompletionReportForPam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProjectCompletionReportSchema)),
            },
          },
          description: 'Project Completion Report',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Get completion report data of a project',
      tags: ['Pam'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
