import { Elysia } from 'elysia'
import {
  CreateOrganizationTailnetRequestSchema,
  CreateOrganizationTailnetResponseSchema,
  ErrorSchema,
  ListOrganizationTailnetsResponseSchema,
  OrganizationTailnetSchema,
  TailnetOAuthClientSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    CreateOrganizationTailnetRequest: CreateOrganizationTailnetRequestSchema,
    CreateOrganizationTailnetResponse: CreateOrganizationTailnetResponseSchema,
    Error: ErrorSchema,
    ListOrganizationTailnetsResponse: ListOrganizationTailnetsResponseSchema,
    OrganizationTailnet: OrganizationTailnetSchema,
    TailnetOAuthClient: TailnetOAuthClientSchema,
  })
  .get('/organizations/:organization/tailnets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationTailnetsParams,
    query: OrganizationsModel.listOrganizationTailnetsQuery,
    response: {
      200: 'ListOrganizationTailnetsResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'List tailnets',
      description:
        'List all tailnets in the organization, including the original tailnet and any\n[API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) created with the tailnet creation\nAPI.\n\nOAuth Scope: `tailnets:read`.\n',
      operationId: 'listOrganizationTailnets',
    },
  })
  .post('/organizations/:organization/tailnets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationTailnetParams,
    body: 'CreateOrganizationTailnetRequest',
    response: {
      200: 'CreateOrganizationTailnetResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Create a tailnet',
      description:
        'Create an [API-only tailnet](https://tailscale.com/docs/features/tailnet-creation-api) in the organization.\nAPI-only tailnets have no human users and do not appear in the admin console. Use them for applications and\ninfrastructure that manage tailnets entirely through the API.\n\nAll plans can create a maximum of 10 tailnets, including their original tailnet. If your use case requires\nmore than 10 tailnets, [contact sales](https://tailscale.com/contact/sales).\n\nThe response includes an OAuth client for the new tailnet. The client secret is returned only in this response\nand cannot be retrieved later, so be sure to record it.\n\nOAuth Scope: `tailnets`.\n',
      operationId: 'createOrganizationTailnet',
    },
  })
