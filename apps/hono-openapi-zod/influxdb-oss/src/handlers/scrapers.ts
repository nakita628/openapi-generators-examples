import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(ScraperTargetResponsesSchema) } },
        },
      },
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
      summary: 'Create a scraper target',
      tags: ['Scraper Targets'],
      responses: {
        '201': {
          description: 'Scraper target created',
          content: { 'application/json': { schema: resolver(ScraperTargetResponseSchema) } },
        },
        default: {
          description: 'Internal server error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', ScraperTargetRequestSchema),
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
          content: { 'application/json': { schema: resolver(ScraperTargetResponseSchema) } },
        },
        default: {
          description: 'Internal server error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ScraperTargetResponseSchema) } },
        },
        default: {
          description: 'Internal server error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      tags: ['Scraper Targets'],
      summary: 'List all labels for a scraper target',
      responses: {
        '200': {
          description: 'A list of labels for a scraper target.',
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      tags: ['Scraper Targets'],
      summary: 'Delete a label from a scraper target',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Scraper target not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ scraperTargetID: z.string(), labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      tags: ['Scraper Targets'],
      summary: 'Remove a member from a scraper target',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ userID: z.string(), scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      tags: ['Scraper Targets'],
      summary: 'Remove an owner from a scraper target',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ userID: z.string(), scraperTargetID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
