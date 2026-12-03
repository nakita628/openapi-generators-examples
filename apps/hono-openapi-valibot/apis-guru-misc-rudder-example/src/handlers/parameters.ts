import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(
                    v.literal('listParameters'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({ parameters: v.array(ParameterSchema) }),
                    v.description('Parameters'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('createParameter'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({ parameters: v.array(ParameterSchema) }),
                    v.description('Parameters'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Id of the parameter'),
                    v.metadata({ examples: ['rudder_file_edit_footer'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('parameterDetails'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({ parameters: v.array(ParameterSchema) }),
                    v.description('Parameters'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Id of the parameter'),
                    v.metadata({ examples: ['rudder_file_edit_footer'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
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
                v.object({
                  action: v.pipe(
                    v.literal('updateParameter'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({ parameters: v.array(ParameterSchema) }),
                    v.description('Parameters'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Id of the parameter'),
                    v.metadata({ examples: ['rudder_file_edit_footer'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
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
                v.object({
                  action: v.pipe(
                    v.literal('deleteParameter'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({ parameters: v.array(ParameterSchema) }),
                    v.description('Parameters'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Id of the parameter'),
                    v.metadata({ examples: ['rudder_file_edit_footer'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.pipe(
                  v.looseObject({
                    action: v.pipe(
                      v.literal('deleteParameter'),
                      v.description('The id of the action'),
                    ),
                    errorDetails: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'Could not delete Parameter rudder_file_edit_footer cause is: Could not find Parameter rudder_file_edit_footer.',
                          ],
                        }),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Id of the parameter'),
                      v.metadata({ examples: ['rudder_file_edit_footer'] }),
                    ),
                    result: v.pipe(v.literal('error'), v.description('Result of the request')),
                  }),
                  v.check((input) => ['data'].every((key) => key in input)),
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
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
