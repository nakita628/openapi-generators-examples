import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ParameterSchema } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('listParameters').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
                      description: 'Parameters',
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('createParameter').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
                      description: 'Parameters',
                    }),
                    id: Schema.String.annotate({
                      description: 'Id of the parameter',
                      jsonSchemaExamples: ['rudder_file_edit_footer'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
    validator('json', Schema.toStandardSchemaV1(ParameterSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('parameterDetails').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
                      description: 'Parameters',
                    }),
                    id: Schema.String.annotate({
                      description: 'Id of the parameter',
                      jsonSchemaExamples: ['rudder_file_edit_footer'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateParameter').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
                      description: 'Parameters',
                    }),
                    id: Schema.String.annotate({
                      description: 'Id of the parameter',
                      jsonSchemaExamples: ['rudder_file_edit_footer'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('deleteParameter').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
                      description: 'Parameters',
                    }),
                    id: Schema.String.annotate({
                      description: 'Id of the parameter',
                      jsonSchemaExamples: ['rudder_file_edit_footer'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      action: Schema.Literal('deleteParameter').annotate({
                        description: 'The id of the action',
                      }),
                      errorDetails: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
                            'Could not delete Parameter rudder_file_edit_footer cause is: Could not find Parameter rudder_file_edit_footer.',
                          ],
                        }),
                      ),
                      id: Schema.String.annotate({
                        description: 'Id of the parameter',
                        jsonSchemaExamples: ['rudder_file_edit_footer'],
                      }),
                      result: Schema.Literal('error').annotate({
                        description: 'Result of the request',
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(Schema.makeFilter((input) => ['data'].every((key) => key in input))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
