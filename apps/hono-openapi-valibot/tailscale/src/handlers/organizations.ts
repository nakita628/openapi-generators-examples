import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ListOrganizationTailnetsResponseSchema,
  CreateOrganizationTailnetRequestSchema,
  CreateOrganizationTailnetResponseSchema,
  _400Response,
  _403Response,
  _404Response,
  _500Response,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organization/tailnets',
    describeRoute({
      summary: 'List tailnets',
      description:
        'List all tailnets in the organization, including the original tailnet and any\n[API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) created with the tailnet creation\nAPI.\n\nOAuth Scope: `tailnets:read`.\n',
      operationId: 'listOrganizationTailnets',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(ListOrganizationTailnetsResponseSchema) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      v.object({ organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })) }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization/tailnets',
    describeRoute({
      summary: 'Create a tailnet',
      description:
        'Create an [API-only tailnet](https://tailscale.com/docs/features/tailnet-creation-api) in the organization.\nAPI-only tailnets have no human users and do not appear in the admin console. Use them for applications and\ninfrastructure that manage tailnets entirely through the API.\n\nAll plans can create a maximum of 10 tailnets, including their original tailnet. If your use case requires\nmore than 10 tailnets, [contact sales](https://tailscale.com/contact/sales).\n\nThe response includes an OAuth client for the new tailnet. The client secret is returned only in this response\nand cannot be retrieved later, so be sure to record it.\n\nOAuth Scope: `tailnets`.\n',
      operationId: 'createOrganizationTailnet',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(CreateOrganizationTailnetResponseSchema) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      v.object({ organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })) }),
    ),
    validator('json', CreateOrganizationTailnetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
