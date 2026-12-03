import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ModifyTrafficMirrorSessionResultSchema,
  TrafficMirrorSessionFieldSchema,
} from '../components'

export const actionModifyTrafficMirrorSessionHandler = new Hono()
  .get(
    '/#Action=ModifyTrafficMirrorSession',
    describeRoute({
      operationId: 'GET_ModifyTrafficMirrorSession',
      description: 'Modifies a Traffic Mirror session.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyTrafficMirrorSessionResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TrafficMirrorSessionId: v.string(),
        TrafficMirrorTargetId: v.optional(v.string()),
        TrafficMirrorFilterId: v.optional(v.string()),
        PacketLength: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        SessionNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        VirtualNetworkId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Description: v.optional(v.string()),
        RemoveField: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrafficMirrorSessionFieldSchema),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyTrafficMirrorSession'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyTrafficMirrorSession',
    describeRoute({
      operationId: 'POST_ModifyTrafficMirrorSession',
      description: 'Modifies a Traffic Mirror session.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyTrafficMirrorSessionResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ModifyTrafficMirrorSession'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
