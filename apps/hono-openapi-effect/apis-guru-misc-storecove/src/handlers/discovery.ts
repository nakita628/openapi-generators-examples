import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CountrySpecificationsSchema,
  DiscoverableParticipantSchema,
  DiscoveredParticipantSchema,
  ErrorModelSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(DiscoveredParticipantSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorModelSchema))),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Discover Network Participant Existence',
      tags: ['Discovery'],
    }),
    validator('json', Schema.toStandardSchemaV1(DiscoverableParticipantSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CountrySpecificationsSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(DiscoveredParticipantSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorModelSchema))),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Disover Network Participant',
      tags: ['Discovery'],
    }),
    validator('json', Schema.toStandardSchemaV1(DiscoverableParticipantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
