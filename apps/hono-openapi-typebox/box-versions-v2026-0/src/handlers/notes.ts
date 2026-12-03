import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  NotesConvertRequestBodySchema,
  NotesConvertResponseSchema,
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

export const notesHandler = new Hono().post(
  '/notes/convert',
  describeRoute({
    operationId: 'post_notes_convert_v2026.0',
    summary: 'Convert content to Box Note',
    description:
      'Creates a Box Note (`.boxnote` file) from supported source content. See the `content_format` field for supported formats.',
    responses: {
      '201': {
        description: 'The note was created successfully.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotesConvertResponseSchema)) },
        },
      },
      '400': {
        description:
          'Returned when the request body is malformed, fails schema validation, or\nrequired fields are missing. A missing or unknown parent folder is not\nindicated with this status (see `404`).',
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
          'Returned when the authenticated user does not have permission to create\na file in the parent folder.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returned when the parent folder does not exist, or the user does not have\naccess to it.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '409': {
        description: 'Returned when a preflight check fails (for example, a name conflict).',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '413': {
        description: 'Returned when the request payload is too large.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '422': {
        description: 'Returned when the content could not be converted to a note.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '500': {
        description: 'Returned when an unexpected server error occurs.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '501': {
        description:
          'Returned when this operation is not implemented or not yet available on\nthe server (for example, while routing to the Notes service is still being\nenabled).',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'Returned when an unexpected client error occurs.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Convert to Box Note'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
  validator('json', toStandardSchemaV1(NotesConvertRequestBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
