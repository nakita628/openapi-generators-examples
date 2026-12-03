import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConcurrencyGroupSchema } from '../components'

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

export const concurrencyGroupsHandler = new Hono()
  .get(
    '/concurrency_groups/list',
    describeRoute({
      summary: 'List all concurrency groups',
      operationId: 'listConcurrencyGroups',
      tags: ['concurrencyGroups'],
      responses: {
        '200': {
          description: 'all concurrency groups',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConcurrencyGroupSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/concurrency_groups/prune/:concurrency_id',
    describeRoute({
      summary: 'Delete concurrency group',
      operationId: 'deleteConcurrencyGroup',
      tags: ['concurrencyGroups'],
      responses: {
        '200': {
          description: 'concurrency group removed',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ concurrency_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/concurrency_groups/:id/key',
    describeRoute({
      summary: 'Get the concurrency key for a job that has concurrency limits enabled',
      description:
        "Requires read access to the job, the same as reading the run itself. Returns 403 for a workspace member who cannot see the run, and 404 when the caller is not a member of the job's workspace.",
      operationId: 'getConcurrencyKey',
      tags: ['concurrencyGroups'],
      responses: {
        '200': {
          description: 'concurrency key for given job',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/concurrency_groups/:id/key_status',
    describeRoute({
      summary: "Get a job's concurrency key and whether its limit held it back",
      description:
        'Requires read access to the job, the same as reading the run itself. Returns null when the job has no concurrency key.',
      operationId: 'getConcurrencyKeyStatus',
      tags: ['concurrencyGroups'],
      responses: {
        '200': {
          description: 'concurrency key and deferral of the given job',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      key: Type.String(),
                      deferred_from: Type.Optional(
                        Type.Union([
                          Type.String({
                            format: 'date-time',
                            description:
                              'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      released_at: Type.Optional(
                        Type.Union([
                          Type.String({
                            format: 'date-time',
                            description:
                              'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
