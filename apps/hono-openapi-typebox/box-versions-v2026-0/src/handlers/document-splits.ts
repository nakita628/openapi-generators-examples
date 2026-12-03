import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  DocumentSplitSchema,
  DocumentSplitCreateRequestSchema,
  DocumentSplitCreateResponseSchema,
  DocumentSplitsSchema,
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

export const documentSplitsHandler = new Hono()
  .get(
    '/document_splits',
    describeRoute({
      operationId: 'get_document_splits_v2026.0',
      summary: 'List Document Split jobs',
      description:
        'Returns a paginated list of Document Split jobs accessible to the\nauthenticated user.',
      responses: {
        '200': {
          description: 'Returns a paginated list of Document Split jobs.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentSplitsSchema)) },
          },
        },
        '400': {
          description:
            'Returned when the user has passed in a malformed `marker` or `limit`\nvalue.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the authenticated user does not have access to the\nDocument Generation feature.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned when the user has sent too many requests in a given amount of\ntime.',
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
      tags: ['Document Split'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/document_splits',
    describeRoute({
      operationId: 'post_document_splits_v2026.0',
      summary: 'Create Document Split job',
      description:
        'Initiates a Document Split job for the supplied source file. The job runs\nasynchronously; clients can poll the returned job ID to track progress.\n\nAll split-specific input lives under `split_input`. When\n`split_input.split_type` is `manual`, provide\n`split_input.split_definition` (continuous page ranges; `version` may be\nomitted or `v_1`). When `split_input.split_type` is `page_selection`,\nprovide `split_input.page_selection` (non-linear page segments; `version`\nmay be omitted or `v_2`). `split_input.prompt` must not be provided for\neither of those variants. When `split_input.split_type` is `smart`,\n`split_input.prompt` is required and neither\n`split_input.split_definition` nor `split_input.page_selection` must be\nprovided.',
      responses: {
        '202': {
          description:
            'The Document Split job was accepted for processing. Returns a reference\nto the newly created job.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DocumentSplitCreateResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Returned when the request body is malformed or required fields are\nmissing.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the authenticated user does not have access to the\nDocument Generation feature.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned when the source file or destination folder cannot be found\nor the user does not have access to it.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned when the user has sent too many requests in a given amount of\ntime.',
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
      tags: ['Document Split'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
    validator('json', toStandardSchemaV1(DocumentSplitCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document_splits/:document_split_id',
    describeRoute({
      operationId: 'get_document_splits_id_v2026.0',
      summary: 'Get Document Split job by ID',
      description:
        'Returns details for a single Document Split job identified by its ID,\nincluding the current status, the input definition, and any output files\nproduced by the job.',
      responses: {
        '200': {
          description: 'Returns the Document Split job.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentSplitSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the authenticated user does not have access to the\nDocument Generation feature.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned when the Document Split job is not found or the user does not\nhave access to it.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned when the user has sent too many requests in a given amount of\ntime.',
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
      tags: ['Document Split'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ document_split_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
