import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NodeSchema, NodeListResultSchema } from '../components'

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

export const infraHandler = new Hono()
  .get(
    '/infra/nodes',
    describeRoute({
      description:
        'Get list of infrastructure nodes. Only admin users can retrieve this information.',
      operationId: 'listNodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NodeListResultSchema)) },
            results: {
              examples: {
                response: {
                  value: [
                    { entity_type: 'NODE', id: '18230:901:1585583463' },
                    { entity_type: 'NODE', id: '18230:901:1706494033' },
                  ],
                },
              },
            },
            total_count: { examples: { response: { value: 2 } } },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List nodes',
      tags: ['Infrastructure'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/infra/nodes/:id',
    describeRoute({
      description:
        'Get details of infrastructure nodes. Only admin users can get this information. The proxy id is\nrequired for adding a data source for selecting appropriate proxy node to add the data source.',
      operationId: 'getNode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NodeSchema)) },
            entity_type: { examples: { response: { value: 'NODE' } } },
            id: { examples: { response: { value: '18230:901:1585583463' } } },
            ip_address: { examples: { response: { value: '10.126.103.156' } } },
            node_id: { examples: { response: { value: 'IOYHU2J' } } },
            node_type: { examples: { response: { value: 'PROXY_VM' } } },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show node details',
      tags: ['Infrastructure'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
