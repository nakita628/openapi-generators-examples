import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CustomVisionErrorSchema, DomainSchema } from '../components'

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

export const domainsHandler = new Hono()
  .get(
    '/domains',
    describeRoute({
      operationId: 'GetDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetDomains request': {
                  $ref: '#/components/examples/Successful_GetDomains_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSchema))),
            },
            'application/xml': {
              examples: {
                'Successful GetDomains request': {
                  $ref: '#/components/examples/Successful_GetDomains_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSchema))),
            },
            'text/xml': {
              examples: {
                'Successful GetDomains request': {
                  $ref: '#/components/examples/Successful_GetDomains_request',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSchema))),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get a list of the available domains.',
      tags: ['DomainsApi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domainId',
    describeRoute({
      operationId: 'GetDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful GetDomain request': {
                  $ref: '#/components/examples/Successful_GetDomain_request',
                },
              },
              schema: resolver(toStandardSchemaV1(DomainSchema)),
            },
            'application/xml': {
              examples: {
                'Successful GetDomain request': {
                  $ref: '#/components/examples/Successful_GetDomain_request',
                },
              },
              schema: resolver(toStandardSchemaV1(DomainSchema)),
            },
            'text/xml': {
              examples: {
                'Successful GetDomain request': {
                  $ref: '#/components/examples/Successful_GetDomain_request',
                },
              },
              schema: resolver(toStandardSchemaV1(DomainSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(CustomVisionErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get information about a specific domain.',
      tags: ['DomainsApi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ domainId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
