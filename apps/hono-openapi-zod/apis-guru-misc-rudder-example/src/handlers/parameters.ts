import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z.literal('listParameters').meta({ description: 'The id of the action' }),
                  data: z
                    .object({ parameters: z.array(ParameterSchema) })
                    .meta({ description: 'Parameters' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z
                    .literal('createParameter')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({ parameters: z.array(ParameterSchema) })
                    .meta({ description: 'Parameters' }),
                  id: z
                    .string()
                    .meta({
                      description: 'Id of the parameter',
                      examples: ['rudder_file_edit_footer'],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'Create a new parameter',
      tags: ['Parameters'],
    }),
    validator('json', ParameterSchema),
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
                z.object({
                  action: z
                    .literal('parameterDetails')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({ parameters: z.array(ParameterSchema) })
                    .meta({ description: 'Parameters' }),
                  id: z
                    .string()
                    .meta({
                      description: 'Id of the parameter',
                      examples: ['rudder_file_edit_footer'],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }),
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
                z.object({
                  action: z
                    .literal('updateParameter')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({ parameters: z.array(ParameterSchema) })
                    .meta({ description: 'Parameters' }),
                  id: z
                    .string()
                    .meta({
                      description: 'Id of the parameter',
                      examples: ['rudder_file_edit_footer'],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }),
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
                z.object({
                  action: z
                    .literal('deleteParameter')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({ parameters: z.array(ParameterSchema) })
                    .meta({ description: 'Parameters' }),
                  id: z
                    .string()
                    .meta({
                      description: 'Id of the parameter',
                      examples: ['rudder_file_edit_footer'],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
              ),
            },
          },
          description: 'Settings',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .looseObject({
                    action: z
                      .literal('deleteParameter')
                      .meta({ description: 'The id of the action' }),
                    errorDetails: z
                      .string()
                      .meta({
                        examples: [
                          'Could not delete Parameter rudder_file_edit_footer cause is: Could not find Parameter rudder_file_edit_footer.',
                        ],
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'Id of the parameter',
                        examples: ['rudder_file_edit_footer'],
                      }),
                    result: z.literal('error').meta({ description: 'Result of the request' }),
                  })
                  .refine((val) => ['data'].every((key) => key in val)),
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
      z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
