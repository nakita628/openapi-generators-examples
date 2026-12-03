import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BusinessGroupResponse, OneBusinessGroupResponse, SpaceResponse } from '../components'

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
      toStandardSchemaV1(
        Type.Object({ Name: Type.Optional(Type.String({ examples: ['Dupond'] })) }),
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
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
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
      toStandardSchemaV1(
        Type.Object({ Name: Type.Optional(Type.String({ examples: ['Client Durand'] })) }),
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
      toStandardSchemaV1(
        Type.Object({ Name: Type.Optional(Type.String({ examples: ['Client Durand'] })) }),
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
    validator('query', toStandardSchemaV1(Type.Object({ Name: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
          Type: Type.Optional(
            Type.Union(
              [
                Type.Literal('private'),
                Type.Literal('enterprise'),
                Type.Literal('company'),
                Type.Literal('association'),
              ],
              { examples: ['private'] },
            ),
          ),
          RegistrationNumber: Type.Optional(Type.String({ examples: ['12345'] })),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P18784'] }),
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
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P18784'] }),
          personId: Type.String({ examples: ['P18784'] }),
          folderId: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Groups: Type.Optional(
            Type.Union(
              [Type.Literal('tax'), Type.Literal('wealth management'), Type.Literal('legal')],
              { examples: [['tax', 'legal']] },
            ),
          ),
          Role: Type.Optional(
            Type.Union([Type.Literal('collaborator'), Type.Literal('manager')], {
              examples: ['collaborator'],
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
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P18784'] }),
          personId: Type.String({ examples: ['P18784'] }),
          folderId: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Logo: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['NIFHAZFA07GA='] })),
              Name: Type.Optional(Type.String({ examples: ['toto.png'] })),
            }),
          ),
          Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
          TemplateSpaceId: Type.Optional(Type.String({ examples: ['PKOJOFOFKAOKF'] })),
          Type: Type.Optional(
            Type.Union(
              [Type.Literal('enterprise'), Type.Literal('company'), Type.Literal('association')],
              { examples: ['company'] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
