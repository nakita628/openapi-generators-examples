import { Elysia, t } from 'elysia'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ScraperTargetRequestSchema,
  ScraperTargetResponseSchema,
  ScraperTargetResponsesSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { ScrapersModel } from './model'

export const scrapers = new Elysia()
  .model({
    AddResourceMemberRequestBody: AddResourceMemberRequestBodySchema,
    Error: ErrorSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    ResourceMember: ResourceMemberSchema,
    ResourceMembers: ResourceMembersSchema,
    ResourceOwner: ResourceOwnerSchema,
    ResourceOwners: ResourceOwnersSchema,
    ScraperTargetRequest: ScraperTargetRequestSchema,
    ScraperTargetResponse: ScraperTargetResponseSchema,
    ScraperTargetResponses: ScraperTargetResponsesSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/scrapers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ScrapersModel.GetScrapersQuery,
    headers: ScrapersModel.GetScrapersHeaders,
    response: { 200: 'ScraperTargetResponses' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'List all scraper targets',
      operationId: 'GetScrapers',
    },
  })
  .post('/scrapers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ScrapersModel.PostScrapersHeaders,
    body: 'ScraperTargetRequest',
    response: { 201: 'ScraperTargetResponse', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Create a scraper target',
      operationId: 'PostScrapers',
    },
  })
  .get('/scrapers/:scraperTargetID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.GetScrapersIDParams,
    headers: ScrapersModel.GetScrapersIDHeaders,
    response: { 200: 'ScraperTargetResponse', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Retrieve a scraper target',
      operationId: 'GetScrapersID',
    },
  })
  .delete('/scrapers/:scraperTargetID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.DeleteScrapersIDParams,
    headers: ScrapersModel.DeleteScrapersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Delete a scraper target',
      operationId: 'DeleteScrapersID',
    },
  })
  .patch('/scrapers/:scraperTargetID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.PatchScrapersIDParams,
    headers: ScrapersModel.PatchScrapersIDHeaders,
    body: 'ScraperTargetRequest',
    response: { 200: 'ScraperTargetResponse', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Update a scraper target',
      operationId: 'PatchScrapersID',
    },
  })
  .get('/scrapers/:scraperTargetID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.GetScrapersIDLabelsParams,
    headers: ScrapersModel.GetScrapersIDLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'List all labels for a scraper target',
      operationId: 'GetScrapersIDLabels',
    },
  })
  .post('/scrapers/:scraperTargetID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.PostScrapersIDLabelsParams,
    headers: ScrapersModel.PostScrapersIDLabelsHeaders,
    body: 'LabelMapping',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Add a label to a scraper target',
      operationId: 'PostScrapersIDLabels',
    },
  })
  .delete('/scrapers/:scraperTargetID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.DeleteScrapersIDLabelsIDParams,
    headers: ScrapersModel.DeleteScrapersIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Delete a label from a scraper target',
      operationId: 'DeleteScrapersIDLabelsID',
    },
  })
  .get('/scrapers/:scraperTargetID/members', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.GetScrapersIDMembersParams,
    headers: ScrapersModel.GetScrapersIDMembersHeaders,
    response: { 200: 'ResourceMembers', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'List all users with member privileges for a scraper target',
      operationId: 'GetScrapersIDMembers',
    },
  })
  .post('/scrapers/:scraperTargetID/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.PostScrapersIDMembersParams,
    headers: ScrapersModel.PostScrapersIDMembersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceMember', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Add a member to a scraper target',
      operationId: 'PostScrapersIDMembers',
    },
  })
  .delete('/scrapers/:scraperTargetID/members/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.DeleteScrapersIDMembersIDParams,
    headers: ScrapersModel.DeleteScrapersIDMembersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Remove a member from a scraper target',
      operationId: 'DeleteScrapersIDMembersID',
    },
  })
  .get('/scrapers/:scraperTargetID/owners', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.GetScrapersIDOwnersParams,
    headers: ScrapersModel.GetScrapersIDOwnersHeaders,
    response: { 200: 'ResourceOwners', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'List all owners of a scraper target',
      operationId: 'GetScrapersIDOwners',
    },
  })
  .post('/scrapers/:scraperTargetID/owners', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.PostScrapersIDOwnersParams,
    headers: ScrapersModel.PostScrapersIDOwnersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceOwner', default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Add an owner to a scraper target',
      operationId: 'PostScrapersIDOwners',
    },
  })
  .delete('/scrapers/:scraperTargetID/owners/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ScrapersModel.DeleteScrapersIDOwnersIDParams,
    headers: ScrapersModel.DeleteScrapersIDOwnersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Scraper Targets'],
      summary: 'Remove an owner from a scraper target',
      operationId: 'DeleteScrapersIDOwnersID',
    },
  })
