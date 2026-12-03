import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AppEventOccurrenceSchema,
  AppEventResolutionResponseSchema,
  BatchInputAppEventOccurrenceSchema,
  BatchResponseAppEventOccurrenceSchema,
  ExternalAppEventResolutionRequestSchema,
  ErrorResponse,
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

export const integratorsHandler = new Hono()
  .post(
    '/integrators/timeline/2026-09/events',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Send event data (single)',
      description: 'Send a single instance of event data to a specified event type.',
      operationId: 'post-/integrators/timeline/2026-09/events_create',
      responses: {
        '200': {
          description:
            'App Event Occurrence was accepted and persisted successfully. Mirrored to UnifiedEvents async.',
          content: {},
        },
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppEventOccurrenceSchema)),
              example: null,
            },
          },
        },
        '400': {
          description:
            'The occurrence has a validation error that prevented us from accepting it for persistence. The response body will contain details about the validation error. Occurrence insert request rejected.',
          content: {},
        },
        '409': {
          description:
            'An occurrence for this event type and occurrence ID already exists. Occurrences are immutable. Occurrence insert request rejected.',
          content: {},
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.schemas.contacts.write'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.schemas.companies.write'] },
        { oauth2: ['crm.schemas.deals.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['tickets.sensitive.v2'] },
        { oauth2: ['crm.schemas.tickets.write'] },
        { oauth2: ['tickets.highly_sensitive.v2'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.write'] },
        { oauth2: ['crm.objects.tickets.sensitive.write'] },
        { oauth2: ['timeline.write'] },
      ],
    }),
    validator('json', toStandardSchemaV1(AppEventOccurrenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrators/timeline/2026-09/events/batch',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch insert events',
      description:
        'Insert a batch of new App Event occurrences into the timeline. Each occurrence in the batch is immutable, and if an occurrence with the same ID already exists, the entire batch will be rejected. The batch can include occurrences from multiple event types, but all must belong to a single portal.',
      operationId:
        'post-/integrators/timeline/2026-09/events/batch_/integrators/timeline/2026-03/events/batch',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseAppEventOccurrenceSchema)),
              example: null,
            },
          },
        },
        '400': {
          description:
            'One or more occurrences has a validation error that prevented us from accepting them for persistence. The response body will contain details about the validation error. Occurrence batch insert request rejected, none were accepted.',
          content: {},
        },
        '409': {
          description:
            'One or more occurrence in the batch already exist. Occurrences are immutable. Occurrence insert request rejected, none were accepted.',
          content: {},
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.schemas.contacts.write'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.schemas.companies.write'] },
        { oauth2: ['crm.schemas.deals.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['tickets.sensitive.v2'] },
        { oauth2: ['crm.schemas.tickets.write'] },
        { oauth2: ['tickets.highly_sensitive.v2'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.write'] },
        { oauth2: ['crm.objects.tickets.sensitive.write'] },
        { oauth2: ['timeline.write'] },
      ],
    }),
    validator('json', toStandardSchemaV1(BatchInputAppEventOccurrenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrators/timeline/2026-09/types/projects',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Resolve Event Type',
      description:
        'Resolve the fully qualified name (FQN) of an App Event Type using its developer coordinates, which include the project name and developer symbol. This endpoint is used for event types managed through Projects and does not support legacy or non-migrated event types.',
      operationId:
        'post-/integrators/timeline/2026-09/types/projects_/integrators/timeline/2026-03/types/projects',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppEventResolutionResponseSchema)),
              example: null,
            },
          },
        },
        '404': {
          description:
            'There is no App Event Type for the provided coordinates. Did you provide them correctly?',
          content: {},
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator('json', toStandardSchemaV1(ExternalAppEventResolutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
