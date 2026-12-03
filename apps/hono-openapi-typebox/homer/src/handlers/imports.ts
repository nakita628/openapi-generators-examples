import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ImportResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ServerErrorResponse,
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

export const importsHandler = new Hono().post(
  '/imports/pcap',
  describeRoute({
    tags: ['Imports'],
    summary: 'Import PCAP',
    operationId: 'importsPcapCreate',
    responses: {
      '201': {
        description: 'Import completed',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ImportResponseSchema)) },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '500': ServerErrorResponse,
    },
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        file: Type.String(),
        override_to_current_time: Type.Optional(
          Type.Union(
            [
              Type.Literal('true'),
              Type.Literal('false'),
              Type.Literal('1'),
              Type.Literal('0'),
              Type.Literal('on'),
              Type.Literal('off'),
            ],
            {
              description:
                'When "true" / "1" / "on", packet timestamps are remapped so the first SIP frame is "now" and later frames keep the same deltas as in the capture.\n',
            },
          ),
        ),
        force_sip_table: Type.Optional(
          Type.String({
            description:
              'Optional. When set, every decoded SIP message is written to this logical DuckLake table instead of auto-routing by method. Values: call, registration, default; aliases: reg, register, hep_proto_1_call, 1_call, etc. Same as multipart field force_table.\n',
            examples: ['registration'],
          }),
        ),
        force_table: Type.Optional(
          Type.String({ description: 'Alias of force_sip_table (same semantics).' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
