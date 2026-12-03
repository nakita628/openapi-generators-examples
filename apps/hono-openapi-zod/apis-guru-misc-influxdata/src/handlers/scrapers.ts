import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ScraperTargetRequestSchema,
  ScraperTargetResponseSchema,
  ScraperTargetResponsesSchema,
} from '../components'

export const scrapersHandler = new Hono()
  .get(
    '/scrapers',
    describeRoute({
      operationId: 'GetScrapers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScraperTargetResponsesSchema) } },
          description: 'All scraper targets',
        },
      },
      summary: 'List all scraper targets',
      tags: ['Scraper Targets'],
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers',
    describeRoute({
      operationId: 'PostScrapers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ScraperTargetResponseSchema) } },
          description: 'Scraper target created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Create a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', ScraperTargetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID',
    describeRoute({
      operationId: 'GetScrapersID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScraperTargetResponseSchema) } },
          description: 'The scraper target',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID',
    describeRoute({
      operationId: 'DeleteScrapersID',
      responses: {
        '204': { description: 'Scraper target deleted' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Delete a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scrapers/:scraperTargetID',
    describeRoute({
      operationId: 'PatchScrapersID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScraperTargetResponseSchema) } },
          description: 'Scraper target updated',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Update a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', ScraperTargetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/labels',
    describeRoute({
      operationId: 'GetScrapersIDLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
          description: 'A list of labels for a scraper target.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/labels',
    describeRoute({
      operationId: 'PostScrapersIDLabels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
          description: 'The newly added label',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteScrapersIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Scraper target not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string(), labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/members',
    describeRoute({
      operationId: 'GetScrapersIDMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
          description: 'A list of scraper target members',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all users with member privileges for a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/members',
    describeRoute({
      operationId: 'PostScrapersIDMembers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
          description: 'Member added to scraper targets',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/members/:userID',
    describeRoute({
      operationId: 'DeleteScrapersIDMembersID',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ userID: z.string(), scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/owners',
    describeRoute({
      operationId: 'GetScrapersIDOwners',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
          description: 'A list of scraper target owners',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/owners',
    describeRoute({
      operationId: 'PostScrapersIDOwners',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
          description: 'Scraper target owner added',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/owners/:userID',
    describeRoute({
      operationId: 'DeleteScrapersIDOwnersID',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from a scraper target',
      tags: ['Scraper Targets'],
    }),
    validator('param', z.object({ userID: z.string(), scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
