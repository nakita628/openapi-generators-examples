import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ImportResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ServerErrorResponse,
} from '../components'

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
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ImportResponseSchema)) },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '500': ServerErrorResponse,
    },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.instanceOf(File),
        override_to_current_time: Schema.optionalKey(
          Schema.Literals(['true', 'false', '1', '0', 'on', 'off']).annotate({
            description:
              'When "true" / "1" / "on", packet timestamps are remapped so the first SIP frame is "now" and later frames keep the same deltas as in the capture.\n',
          }),
        ),
        force_sip_table: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Optional. When set, every decoded SIP message is written to this logical DuckLake table instead of auto-routing by method. Values: call, registration, default; aliases: reg, register, hep_proto_1_call, 1_call, etc. Same as multipart field force_table.\n',
            jsonSchemaExamples: ['registration'],
          }),
        ),
        force_table: Schema.optionalKey(
          Schema.String.annotate({ description: 'Alias of force_sip_table (same semantics).' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
