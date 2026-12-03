import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      summary: 'User Information',
      description: 'Provides information about the user that is currently signed in.',
      tags: ['User'],
      operationId: 'getCurrentUser',
      responses: {
        '200': {
          description: 'User login information.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    avatar_url: Type.String({ description: "URL to the user's avatar on the VCS" }),
                    id: Type.String({ format: 'uuid', description: 'The unique ID of the user.' }),
                    login: Type.String({
                      description: 'The login information for the user on the VCS.',
                    }),
                    name: Type.String({ description: 'The name of the user.' }),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/collaborations',
    describeRoute({
      summary: 'Collaborations',
      description:
        "Provides the set of organizations of which a user is a member or a collaborator.\n\nThe set of organizations that a user can collaborate on is composed of:\n\n* Organizations that the current user belongs to across VCS types (e.g. BitBucket, GitHub)\n* The parent organization of repository that the user can collaborate on, but is not necessarily a member of\n* The organization of the current user's account",
      tags: ['User'],
      operationId: 'getCollaborations',
      responses: {
        '200': {
          description: 'Collaborations',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.String({
                        format: 'uuid',
                        description: 'The UUID of the organization',
                      }),
                      'vcs-type': Type.String({ description: 'The VCS provider' }),
                      name: Type.String({ description: 'The name of the organization' }),
                      avatar_url: Type.String({
                        description: "URL to the user's avatar on the VCS",
                      }),
                      slug: Type.String({ description: 'The slug of the organization' }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
