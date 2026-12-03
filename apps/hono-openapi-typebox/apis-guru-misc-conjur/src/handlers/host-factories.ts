import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UnauthorizedErrorResponse, UnprocessableEntityResponse } from '../components'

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

export const hostFactoriesHandler = new Hono().post(
  '/host_factories/hosts',
  describeRoute({
    description:
      'Creates a Host using the Host Factory and returns a JSON description of it.\n\nRequires a host factory token, which can be created using the create tokens API.\nIn practice, this token is usually provided automatically as part of Conjur integration with your\nhost provisioning infrastructure.\n\nNote: If the token was created with a CIDR restriction, you must make this API request from a whitelisted address.\n',
    operationId: 'createHost',
    responses: {
      '201': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    annotations: Type.Array(Type.String()),
                    api_key: Type.String(),
                    created_at: Type.String(),
                    id: Type.String(),
                    owner: Type.String(),
                    permissions: Type.Array(Type.String()),
                  },
                  {
                    description: 'Contains information about a created host',
                    examples: [
                      {
                        annotations: [],
                        api_key: 'rq5bk73nwjnm52zdj87993ezmvx3m75k3whwxszekvmnwdqek0r',
                        created_at: '2017-08-07T22:30:00.145+00:00',
                        id: 'myorg:host:brand-new-host',
                        owner: 'myorg:host_factory:hf-db',
                        permissions: [],
                      },
                    ],
                  },
                ),
              ),
            ),
          },
        },
        description: 'The response body contains the newly-created host',
      },
      '401': UnauthorizedErrorResponse,
      '422': UnprocessableEntityResponse,
    },
    security: [{ conjurAuth: [] }],
    summary: 'Creates a Host using the Host Factory.',
    tags: ['host factory'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object(
        {
          annotations: Type.Optional(
            Type.Object(
              {},
              {
                description: 'Annotations to apply to the new host',
                examples: [{ description: 'new db host', puppet: 'true' }],
              },
            ),
          ),
          id: Type.String({
            description:
              'Identifier of the host to be created. It will be created within the account of the host factory.',
            examples: ['my-new-host'],
          }),
        },
        { examples: [{ id: 'new-host' }] },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
