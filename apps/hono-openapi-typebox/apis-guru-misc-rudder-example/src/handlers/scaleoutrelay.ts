import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const scaleoutrelayHandler = new Hono()
  .post(
    '/scaleoutrelay/demote/:nodeId',
    describeRoute({
      description: 'Demote a relay to a simple node.',
      operationId: 'demoteToNode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('demoteToNode', { description: 'The id of the action' }),
                    data: Type.String({
                      description: 'Success or error message',
                      examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Demote to node response',
        },
      },
      summary: 'Demote a relay to simple node',
      tags: ['🧩 Scale out Relay'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scaleoutrelay/promote/:nodeId',
    describeRoute({
      description: 'Promote a node to relay',
      operationId: 'promoteToRelay',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('promoteToRelay', { description: 'The id of the action' }),
                    data: Type.String({
                      description: 'Success or error message',
                      examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Promote response',
        },
      },
      summary: 'Promote a node to relay',
      tags: ['🧩 Scale out Relay'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
