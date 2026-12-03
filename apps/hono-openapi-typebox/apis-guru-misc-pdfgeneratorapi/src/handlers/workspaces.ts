import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  Error500Response,
  SuccessResponse,
  WorkspaceResponse,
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

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/workspaceId',
    describeRoute({
      description: 'Returns workspace information',
      operationId: 'getWorkspace',
      responses: {
        '200': WorkspaceResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Get workspace',
      tags: ['Workspaces'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ workspaceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/workspaceId',
    describeRoute({
      description: 'Deletes the workspace',
      operationId: 'deleteWorkspace',
      responses: {
        '200': SuccessResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Delete workspace',
      tags: ['Workspaces'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ workspaceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
