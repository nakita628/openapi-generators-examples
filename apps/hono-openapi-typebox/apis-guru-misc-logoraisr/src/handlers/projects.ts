import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProjectSchema, ProjectRequestSchema, ProjectResponseSchema } from '../components'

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

export const projectsHandler = new Hono()
  .get(
    '/projects/',
    describeRoute({
      description: "This GET-Method lists the user's projects.",
      operationId: 'projects_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
          description: '',
        },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT FOUND' },
      },
      summary: 'Get user project list.',
      tags: ['projects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/',
    describeRoute({
      description: 'This POST-Method creates a new project.',
      operationId: 'projects_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectResponseSchema)) },
          },
          description: '',
        },
        '400': { description: 'BAD REQUEST' },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT FOUND' },
      },
      summary: 'Create a new project.',
      tags: ['projects'],
    }),
    validator('json', toStandardSchemaV1(ProjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_number/',
    describeRoute({
      description: 'This GET-Method returns a specific project.',
      operationId: 'projects_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
          description: '',
        },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT FOUND' },
      },
      summary: 'Get project details.',
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_number: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
