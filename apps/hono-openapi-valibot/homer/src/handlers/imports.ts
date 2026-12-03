import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(ImportResponseSchema) } },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '500': ServerErrorResponse,
    },
  }),
  validator(
    'form',
    v.object({
      file: v.file(),
      override_to_current_time: v.optional(
        v.pipe(
          v.picklist(['true', 'false', '1', '0', 'on', 'off']),
          v.description(
            'When "true" / "1" / "on", packet timestamps are remapped so the first SIP frame is "now" and later frames keep the same deltas as in the capture.\n',
          ),
        ),
      ),
      force_sip_table: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional. When set, every decoded SIP message is written to this logical DuckLake table instead of auto-routing by method. Values: call, registration, default; aliases: reg, register, hep_proto_1_call, 1_call, etc. Same as multipart field force_table.\n',
          ),
          v.metadata({ examples: ['registration'] }),
        ),
      ),
      force_table: v.optional(
        v.pipe(v.string(), v.description('Alias of force_sip_table (same semantics).')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
