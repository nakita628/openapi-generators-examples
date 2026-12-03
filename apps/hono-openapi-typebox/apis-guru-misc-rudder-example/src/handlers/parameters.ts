import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ParameterSchema } from '../components'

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

export const parametersHandler = new Hono()
  .get(
    '/parameters',
    describeRoute({
      description: 'Get the current value of all the global parameters',
      operationId: 'listParameters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listParameters', { description: 'The id of the action' }),
                    data: Type.Object(
                      { parameters: Type.Array(ParameterSchema) },
                      { description: 'Parameters' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'List all global parameters',
      tags: ['Parameters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/parameters',
    describeRoute({
      description: 'Create a new global parameter',
      operationId: 'createParameter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('createParameter', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      { parameters: Type.Array(ParameterSchema) },
                      { description: 'Parameters' },
                    ),
                    id: Type.String({
                      description: 'Id of the parameter',
                      examples: ['rudder_file_edit_footer'],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'Create a new parameter',
      tags: ['Parameters'],
    }),
    validator('json', toStandardSchemaV1(ParameterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/parameters/:parameterId',
    describeRoute({
      description: 'Get the current value of a given parameter',
      operationId: 'parameterDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('parameterDetails', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      { parameters: Type.Array(ParameterSchema) },
                      { description: 'Parameters' },
                    ),
                    id: Type.String({
                      description: 'Id of the parameter',
                      examples: ['rudder_file_edit_footer'],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'Get the value of a parameter',
      tags: ['Parameters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ parameterId: Type.String({ examples: ['rudder_file_edit_header'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/parameters/:parameterId',
    describeRoute({
      description: 'Update the properties of a parameter',
      operationId: 'updateParameter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateParameter', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      { parameters: Type.Array(ParameterSchema) },
                      { description: 'Parameters' },
                    ),
                    id: Type.String({
                      description: 'Id of the parameter',
                      examples: ['rudder_file_edit_footer'],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: "Update a parameter's value",
      tags: ['Parameters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ parameterId: Type.String({ examples: ['rudder_file_edit_header'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/parameters/:parameterId',
    describeRoute({
      description: 'Delete an existing parameter',
      operationId: 'deleteParameter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('deleteParameter', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      { parameters: Type.Array(ParameterSchema) },
                      { description: 'Parameters' },
                    ),
                    id: Type.String({
                      description: 'Id of the parameter',
                      examples: ['rudder_file_edit_footer'],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Settings',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('deleteParameter', {
                      description: 'The id of the action',
                    }),
                    errorDetails: Type.Optional(
                      Type.String({
                        examples: [
                          'Could not delete Parameter rudder_file_edit_footer cause is: Could not find Parameter rudder_file_edit_footer.',
                        ],
                      }),
                    ),
                    id: Type.String({
                      description: 'Id of the parameter',
                      examples: ['rudder_file_edit_footer'],
                    }),
                    result: Type.Literal('error', { description: 'Result of the request' }),
                    data: Type.Unknown(),
                  }),
                ),
              ),
            },
          },
          description: 'Non existing parameter',
        },
      },
      summary: 'Delete a parameter',
      tags: ['Parameters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ parameterId: Type.String({ examples: ['rudder_file_edit_header'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
