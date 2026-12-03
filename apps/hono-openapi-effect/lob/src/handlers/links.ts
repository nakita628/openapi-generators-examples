import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MetadataSchema,
  ErrorSchema,
  CampaignIdSchema,
  RedirectLinkSchema,
  LinkResponseSchema,
  LinkDeleteResponseSchema,
  LinkUpdateSchema,
  LinksResponseSchema,
  LinkSingleSchema,
} from '../components'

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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LinkResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LinkDeleteResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LinkResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: {
                error: { code: 'invalid', message: 'redirect_link is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LinkUpdateSchema)),
    validator('form', Schema.toStandardSchemaV1(LinkUpdateSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LinksResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          campaign_id: Schema.optionalKey(CampaignIdSchema),
          domain_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(dom)_[a-zA-Z0-9]+$/)),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LinkResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: {
                error: { code: 'invalid', message: 'redirect_link is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LinkSingleSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the URL.' }),
          ),
          redirect_link: RedirectLinkSchema,
          domain: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('lob.st')),
          ).annotate({ description: 'The registered domain to be used for the short URL.' }),
          slug: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique path for the shortened URL, if empty a unique path will be used.',
            }),
          ),
          metadata: Schema.optionalKey(MetadataSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
