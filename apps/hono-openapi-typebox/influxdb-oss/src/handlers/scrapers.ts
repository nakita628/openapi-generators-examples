import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ErrorSchema,
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  ScraperTargetRequestSchema,
  ScraperTargetResponseSchema,
  ScraperTargetResponsesSchema,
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

export const scrapersHandler = new Hono()
  .get(
    '/scrapers',
    describeRoute({
      operationId: 'GetScrapers',
      tags: ['Scraper Targets'],
      summary: 'List all scraper targets',
      responses: {
        '200': {
          description: 'All scraper targets',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScraperTargetResponsesSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          id: Type.Optional(Type.Array(Type.String())),
          orgID: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers',
    describeRoute({
      operationId: 'PostScrapers',
      summary: 'Create a scraper target',
      tags: ['Scraper Targets'],
      responses: {
        '201': {
          description: 'Scraper target created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScraperTargetResponseSchema)),
            },
          },
        },
        default: {
          description: 'Internal server error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ScraperTargetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID',
    describeRoute({
      operationId: 'GetScrapersID',
      tags: ['Scraper Targets'],
      summary: 'Retrieve a scraper target',
      responses: {
        '200': {
          description: 'The scraper target',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScraperTargetResponseSchema)),
            },
          },
        },
        default: {
          description: 'Internal server error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID',
    describeRoute({
      operationId: 'DeleteScrapersID',
      tags: ['Scraper Targets'],
      summary: 'Delete a scraper target',
      responses: {
        '204': { description: 'Scraper target deleted' },
        default: {
          description: 'Internal server error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scrapers/:scraperTargetID',
    describeRoute({
      operationId: 'PatchScrapersID',
      summary: 'Update a scraper target',
      tags: ['Scraper Targets'],
      responses: {
        '200': {
          description: 'Scraper target updated',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScraperTargetResponseSchema)),
            },
          },
        },
        default: {
          description: 'Internal server error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ScraperTargetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/labels',
    describeRoute({
      operationId: 'GetScrapersIDLabels',
      tags: ['Scraper Targets'],
      summary: 'List all labels for a scraper target',
      responses: {
        '200': {
          description: 'A list of labels for a scraper target.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelsResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/labels',
    describeRoute({
      operationId: 'PostScrapersIDLabels',
      tags: ['Scraper Targets'],
      summary: 'Add a label to a scraper target',
      responses: {
        '201': {
          description: 'The newly added label',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteScrapersIDLabelsID',
      tags: ['Scraper Targets'],
      summary: 'Delete a label from a scraper target',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Scraper target not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String(), labelID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/members',
    describeRoute({
      operationId: 'GetScrapersIDMembers',
      tags: ['Scraper Targets'],
      summary: 'List all users with member privileges for a scraper target',
      responses: {
        '200': {
          description: 'A list of scraper target members',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMembersSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/members',
    describeRoute({
      operationId: 'PostScrapersIDMembers',
      tags: ['Scraper Targets'],
      summary: 'Add a member to a scraper target',
      responses: {
        '201': {
          description: 'Member added to scraper targets',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMemberSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/members/:userID',
    describeRoute({
      operationId: 'DeleteScrapersIDMembersID',
      tags: ['Scraper Targets'],
      summary: 'Remove a member from a scraper target',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), scraperTargetID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/owners',
    describeRoute({
      operationId: 'GetScrapersIDOwners',
      tags: ['Scraper Targets'],
      summary: 'List all owners of a scraper target',
      responses: {
        '200': {
          description: 'A list of scraper target owners',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnersSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/owners',
    describeRoute({
      operationId: 'PostScrapersIDOwners',
      tags: ['Scraper Targets'],
      summary: 'Add an owner to a scraper target',
      responses: {
        '201': {
          description: 'Scraper target owner added',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnerSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scraperTargetID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/owners/:userID',
    describeRoute({
      operationId: 'DeleteScrapersIDOwnersID',
      tags: ['Scraper Targets'],
      summary: 'Remove an owner from a scraper target',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), scraperTargetID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
