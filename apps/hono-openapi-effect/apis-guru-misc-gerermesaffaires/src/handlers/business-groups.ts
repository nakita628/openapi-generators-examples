import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] }),
          ),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] }),
          ),
        }),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ Name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id',
    describeRoute({
      description: 'Returns a group',
      responses: { '200': OneBusinessGroupResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id/spaces',
    describeRoute({
      description: 'Returns spaces of the business group with id',
      responses: { '200': SpaceResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['private'],
            }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Groups: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('tax'),
              Schema.Literal('wealth management'),
              Schema.Literal('legal'),
            ]).annotate({ jsonSchemaExamples: [['tax', 'legal']] }),
          ),
          Role: Schema.optionalKey(
            Schema.Literals(['collaborator', 'manager']).annotate({
              jsonSchemaExamples: ['collaborator'],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Logo: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          TemplateSpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PKOJOFOFKAOKF'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['company'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
