import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  CreateTransitGatewayConnectResultSchema,
  ProtocolValueSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateTransitGatewayConnectHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayConnect',
    describeRoute({
      operationId: 'GET_CreateTransitGatewayConnect',
      description:
        '<p>Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a transit gateway and an appliance.</p> <p>A Connect attachment uses an existing VPC or Amazon Web Services Direct Connect attachment as the underlying transport mechanism.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTransitGatewayConnectResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TransportTransitGatewayAttachmentId: v.string(),
        Options: v.pipe(
          v.object({
            Protocol: v.intersect([
              ProtocolValueSchema,
              v.pipe(v.any(), v.description('The tunnel protocol.')),
            ]),
          }),
          v.description('The options for a Connect attachment.'),
        ),
        TagSpecification: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      ResourceType: v.intersect([
                        ResourceTypeSchema,
                        v.pipe(v.any(), v.description('The type of resource to tag on creation.')),
                      ]),
                      Tags: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([TagSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The tags to apply to the resource.')),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateTransitGatewayConnect'),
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
    '/#Action=CreateTransitGatewayConnect',
    describeRoute({
      operationId: 'POST_CreateTransitGatewayConnect',
      description:
        '<p>Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a transit gateway and an appliance.</p> <p>A Connect attachment uses an existing VPC or Amazon Web Services Direct Connect attachment as the underlying transport mechanism.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTransitGatewayConnectResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('CreateTransitGatewayConnect'),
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
