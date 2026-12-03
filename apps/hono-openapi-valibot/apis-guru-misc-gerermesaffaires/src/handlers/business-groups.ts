import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })) })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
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
      v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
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
    validator('query', v.partial(v.object({ Name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id',
    describeRoute({
      description: 'Returns a group',
      responses: { '200': OneBusinessGroupResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id/spaces',
    describeRoute({
      description: 'Returns spaces of the business group with id',
      responses: { '200': SpaceResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Groups: v.pipe(
            v.union([v.literal('tax'), v.literal('wealth management'), v.literal('legal')]),
            v.metadata({ examples: [['tax', 'legal']] }),
          ),
          Role: v.pipe(
            v.picklist(['collaborator', 'manager']),
            v.metadata({ examples: ['collaborator'] }),
          ),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Logo: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PKOJOFOFKAOKF'] })),
          Type: v.pipe(
            v.picklist(['enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
