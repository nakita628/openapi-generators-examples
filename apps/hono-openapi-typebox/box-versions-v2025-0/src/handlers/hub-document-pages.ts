import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, HubDocumentPagesSchema } from '../components'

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

export const hubDocumentPagesHandler = new Hono().get(
  '/hub_document_pages',
  describeRoute({
    operationId: 'get_hub_document_pages_v2025.0',
    summary: 'List Hub Document Pages',
    description:
      'Retrieves a list of Hub Document Pages for the specified hub.\nIncludes both root-level pages and sub pages.',
    responses: {
      '200': {
        description:
          'Returns a Hub Document Pages response whose `entries` array contains root-level pages and sub pages. Includes pagination when more results are available.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(HubDocumentPagesSchema)),
            examples: {
              pages: {
                summary: 'Pages (root and sub pages)',
                value: {
                  entries: [
                    {
                      id: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
                      type: 'page',
                      title_fragment: 'This is the home page title !!',
                    },
                    {
                      id: 'df6be226-6a40-429e-afd3-0e9ea73f1990',
                      type: 'page',
                      parent_id: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
                      title_fragment: 'This is the second page title !!',
                    },
                  ],
                  type: 'document_pages',
                  limit: 1000,
                  next_marker: null,
                },
              },
              with_pagination: {
                summary: 'With next page marker',
                value: {
                  entries: [
                    {
                      id: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
                      type: 'page',
                      title_fragment: 'This is the home page title !!',
                    },
                  ],
                  type: 'document_pages',
                  limit: 1,
                  next_marker: 'df6be226-6a40-429e-afd3-0e9ea73f1990',
                },
              },
            },
          },
        },
      },
      '401': {
        description:
          'Returned when the access token provided in the Authorization header\nis not recognized or not provided.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returned if the Box Hub is not found, or the user does not\nhave access to the Box Hub.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Box Hub Document'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        hub_id: Type.String(),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
  (c) => { throw new Error('Not implemented') },
)
