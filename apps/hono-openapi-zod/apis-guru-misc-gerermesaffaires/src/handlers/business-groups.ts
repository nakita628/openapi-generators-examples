import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BusinessGroupResponse, OneBusinessGroupResponse, SpaceResponse } from '../components'

export const businessGroupsHandler = new Hono()
  .get(
    '/business-groups',
    describeRoute({
      description: 'Returns a list of groups custom ordered by name',
      responses: { '200': BusinessGroupResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups',
    describeRoute({
      description: 'Adds a group (only for managers and ADN collaborators)',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of group created',
          headers: {
            Location: {
              schema: {
                description: 'path of the group created',
                example: '/business-groups/P64684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Client Durand'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business-groups',
    describeRoute({
      description: 'Modifies an object',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Client Durand'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/all',
    describeRoute({
      description: 'Returns list of groups custom for managers',
      responses: { '200': BusinessGroupResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('query', z.object({ Name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id',
    describeRoute({
      description: 'Returns a group',
      responses: { '200': OneBusinessGroupResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id/spaces',
    describeRoute({
      description: 'Returns spaces of the business group with id',
      responses: { '200': SpaceResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        Type: z
          .enum(['private', 'enterprise', 'company', 'association'])
          .meta({ examples: ['private'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business-groups/:id/spaces/:spaceId',
    describeRoute({
      description: 'Remove a customer space from partner',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/guest-in-space',
    describeRoute({
      description: 'send an invitation to manager the private space of personId',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of space created',
          headers: {
            Location: {
              schema: {
                description: 'path of the space created',
                example: '/business-groups/P468486/spaces/P64684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Groups: z
          .union([z.literal('tax'), z.literal('wealth management'), z.literal('legal')])
          .meta({ examples: [['tax', 'legal']] })
          .exactOptional(),
        Role: z
          .enum(['collaborator', 'manager'])
          .meta({ examples: ['collaborator'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/spaces',
    describeRoute({
      description: 'Add a Space in a group',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of space created',
          headers: {
            Location: {
              schema: {
                description: 'path of the space created',
                example: '/business-groups/P468486/spaces/P64684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Logo: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['NIFHAZFA07GA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['toto.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        TemplateSpaceId: z
          .string()
          .meta({ examples: ['PKOJOFOFKAOKF'] })
          .exactOptional(),
        Type: z
          .enum(['enterprise', 'company', 'association'])
          .meta({ examples: ['company'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
