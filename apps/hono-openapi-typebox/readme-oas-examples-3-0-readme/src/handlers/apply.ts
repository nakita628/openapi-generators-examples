import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApplySchema, JobOpeningSchema } from '../components'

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

export const applyHandler = new Hono()
  .get(
    '/apply',
    describeRoute({
      operationId: 'getOpenRoles',
      summary: 'Get open roles',
      description: "Returns all the roles we're hiring for at ReadMe!",
      tags: ['Apply to ReadMe'],
      responses: {
        '200': {
          description: "All the roles that we're hiring for.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(JobOpeningSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apply',
    describeRoute({
      operationId: 'applyToReadMe',
      summary: 'Submit your application!',
      description:
        'This endpoint will let you apply to a job at ReadMe programatically, without having to go through our UI!',
      tags: ['Apply to ReadMe'],
      responses: { '200': { description: 'You did it!' } },
    }),
    validator('json', toStandardSchemaV1(ApplySchema)),
    (c) => { throw new Error('Not implemented') },
  )
