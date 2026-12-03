import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CountrySpecificationsSchema,
  DiscoverableParticipantSchema,
  DiscoveredParticipantSchema,
  ErrorModelSchema,
} from '../components'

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

export const discoveryHandler = new Hono()
  .post(
    '/discovery/exists',
    describeRoute({
      description: 'Discover if a network participant exists.',
      operationId: 'discovery_exists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DiscoveredParticipantSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ErrorModelSchema))),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Discover Network Participant Existence',
      tags: ['Discovery'],
    }),
    validator('json', toStandardSchemaV1(DiscoverableParticipantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/identifiers',
    describeRoute({
      description:
        'Discover the identifiers used in each country, for routing, for legal identification as well as for tax identification purposes. We are currently testing this endpoint with selected Customers. If you would like to participate, please contact us.',
      operationId: 'discovery_identifiers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CountrySpecificationsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Discover Country Identifiers ** EXPERIMENTAL',
      tags: ['Discovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/discovery/receives',
    describeRoute({
      description: 'Discover a network participant and capabilities.',
      operationId: 'discovery_receives',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DiscoveredParticipantSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ErrorModelSchema))),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Disover Network Participant',
      tags: ['Discovery'],
    }),
    validator('json', toStandardSchemaV1(DiscoverableParticipantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
