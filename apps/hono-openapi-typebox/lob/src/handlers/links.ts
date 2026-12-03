import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  CampaignIdSchema,
  LinkResponseSchema,
  LinkDeleteResponseSchema,
  LinkUpdateSchema,
  LinksResponseSchema,
  LinkSingleSchema,
} from '../components'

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

export const linksHandler = new Hono()
  .get(
    '/links/:link_id',
    describeRoute({
      operationId: 'links_get',
      summary: 'Retrieve a link',
      description: 'Retrieves a single shortened link.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a single link.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ link_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/links/:link_id',
    describeRoute({
      operationId: 'links_delete',
      summary: 'Delete Link',
      description: 'Delete the shortened link.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the deleted short link object',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkDeleteResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ link_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/links/:link_id',
    describeRoute({
      operationId: 'link_update',
      summary: 'Update a Link',
      description: 'Update any of the properties of a shortened link.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the updated link.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                error: { code: 'invalid', message: 'redirect_link is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ link_id: Type.String() }))),
    validator('json', toStandardSchemaV1(LinkUpdateSchema)),
    validator('form', toStandardSchemaV1(LinkUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/links',
    describeRoute({
      operationId: 'links_list',
      summary: 'List all links',
      description:
        'Retrieves a list of shortened links. The list is sorted by  creation date, with the most recently created appearing first.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the deleted link object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinksResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'before/after': Type.Optional(
            Type.Intersect([
              Type.Object({
                before: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  }),
                ),
                after: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  }),
                ),
              }),
              Type.Union([Type.Any(), Type.Any()]),
            ]),
          ),
          campaign_id: Type.Optional(CampaignIdSchema),
          domain_id: Type.Optional(Type.String({ pattern: '^(dom)_[a-zA-Z0-9]+$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/links',
    describeRoute({
      operationId: 'link_create',
      summary: 'Create Link',
      description:
        "Given a long URL, shorten your URL either by using a custom domain or Lob's own short domain.",
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a successfully created link.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                error: { code: 'invalid', message: 'redirect_link is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(LinkSingleSchema)),
    validator('form', toStandardSchemaV1(LinkSingleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
