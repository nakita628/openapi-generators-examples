import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiEndpointsSchema, ApiVersionSchema, ApiVersionsSchema } from '../components'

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

export const infoHandler = new Hono()
  .get(
    '/info',
    describeRoute({
      description: 'List all endpoints and their version',
      operationId: 'apiGeneralInformations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('apiGeneralInformations', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      availableVersions: Type.Array(ApiVersionsSchema),
                      documentation: Type.String({ description: 'Link to Rudder API description' }),
                      endpoints: Type.Array(ApiEndpointsSchema),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'API endpoints',
        },
      },
      summary: 'List all endoints',
      tags: ['API Info'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/details/:endpointName',
    describeRoute({
      description: 'Get the description and the list of supported version for one API endpoint',
      operationId: 'apiInformations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('apiInformations', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      documentation: Type.String({ description: 'Link to Rudder API description' }),
                      endpointName: Type.String({
                        description:
                          'The endpoint name as key and the endpoint description as value',
                      }),
                      endpoints: Type.Array(
                        Type.Object(
                          {
                            httpVerb: Type.Optional(Type.Any()),
                            version: Type.Optional(ApiVersionSchema),
                          },
                          {
                            description: 'Supported path and version for that endpoint',
                            examples: [
                              '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
                            ],
                          },
                        ),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'API Endpoint information',
        },
      },
      summary: 'Get information about one API endpoint',
      tags: ['API Info'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ endpointName: Type.String({ examples: ['listAcceptedNodes'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/:sectionId',
    describeRoute({
      description: 'Get all endpoints in the given section with their supported version.',
      operationId: 'apiSubInformations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('apiSubInformations', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      availableVersions: Type.Array(ApiVersionsSchema),
                      documentation: Type.String({ description: 'Link to Rudder API description' }),
                      endpoints: Type.Array(ApiEndpointsSchema),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Endpoint information',
        },
      },
      summary: 'Get information on endpoint in a section',
      tags: ['API Info'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ sectionId: Type.String({ examples: ['nodes'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
